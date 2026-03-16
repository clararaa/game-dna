"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Dna, ChevronRight, Sparkles, Sword, BookOpen, Compass, Users, Heart, Brain, RotateCcw } from "lucide-react";
import { testQuestions, dnaResults, type DnaTypeKey } from "@/data/dna-test";
import DnaShareCard from "@/components/DnaShareCard";

const iconMap: Record<string, React.ReactNode> = {
  Sword: <Sword className="w-8 h-8" />,
  BookOpen: <BookOpen className="w-8 h-8" />,
  Compass: <Compass className="w-8 h-8" />,
  Users: <Users className="w-8 h-8" />,
  Heart: <Heart className="w-8 h-8" />,
  Brain: <Brain className="w-8 h-8" />,
};

export default function OnboardingPage() {
  const router = useRouter();
  const [phase, setPhase] = useState<"intro" | "test" | "result">("intro");
  const [currentQ, setCurrentQ] = useState(0);
  const [scores, setScores] = useState<Record<DnaTypeKey, number>>({
    challenger: 0, storyteller: 0, explorer: 0, social: 0, healer: 0, strategist: 0,
  });
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [resultType, setResultType] = useState<DnaTypeKey | null>(null);
  const [showResultDetail, setShowResultDetail] = useState(false);

  // Intro → Test
  const startTest = () => {
    setPhase("test");
  };

  // Handle answer selection
  const handleChoice = (choiceIdx: number) => {
    if (isTransitioning) return;
    setSelectedChoice(choiceIdx);
    setIsTransitioning(true);

    const choice = testQuestions[currentQ].choices[choiceIdx];
    const newScores = { ...scores };
    Object.entries(choice.scores).forEach(([key, val]) => {
      newScores[key as DnaTypeKey] += val;
    });
    setScores(newScores);

    setTimeout(() => {
      if (currentQ < testQuestions.length - 1) {
        setCurrentQ((q) => q + 1);
        setSelectedChoice(null);
        setIsTransitioning(false);
      } else {
        // Calculate result
        const sorted = Object.entries(newScores).sort(([, a], [, b]) => b - a);
        const topType = sorted[0][0] as DnaTypeKey;
        setResultType(topType);
        setPhase("result");
        setIsTransitioning(false);

        // Save to localStorage
        const profile = {
          dnaType: topType,
          scores: newScores,
          completedAt: new Date().toISOString(),
        };
        localStorage.setItem("game-dna-profile", JSON.stringify(profile));
      }
    }, 600);
  };

  // Go to main app
  const goToHome = () => {
    router.push("/");
  };

  // Retry test
  const retryTest = () => {
    setPhase("intro");
    setCurrentQ(0);
    setScores({ challenger: 0, storyteller: 0, explorer: 0, social: 0, healer: 0, strategist: 0 });
    setSelectedChoice(null);
    setResultType(null);
    setShowResultDetail(false);
  };

  // Result animation
  useEffect(() => {
    if (phase === "result") {
      const timer = setTimeout(() => setShowResultDetail(true), 800);
      return () => clearTimeout(timer);
    }
  }, [phase]);

  const progress = phase === "test" ? ((currentQ + 1) / testQuestions.length) * 100 : 0;

  // ====== INTRO SCREEN ======
  if (phase === "intro") {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-4">
        <div className="max-w-lg w-full text-center">
          {/* DNA Icon Animation */}
          <div className="relative mb-8 inline-block">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#ff6b2b] to-[#ff4500] flex items-center justify-center mx-auto animate-pulse">
              <Dna className="w-12 h-12 text-white" />
            </div>
            <Sparkles className="w-5 h-5 text-[#ff6b2b] absolute -top-1 -right-1 animate-bounce" />
          </div>

          <h1 className="text-3xl font-bold text-white mb-3">
            당신의 <span className="text-[#ff6b2b]">Game DNA</span>를 찾아보세요
          </h1>
          <p className="text-[#888] mb-2 text-sm leading-relaxed">
            8개의 질문에 답하면 당신만의 게이머 성향을 분석해드립니다.
          </p>
          <p className="text-[#555] text-xs mb-10">약 2분 소요</p>

          {/* DNA Types Preview */}
          <div className="grid grid-cols-3 gap-2 mb-10">
            {Object.values(dnaResults).map((dna) => (
              <div
                key={dna.key}
                className="bg-[#141414] border border-white/[0.06] rounded-lg p-3 text-center"
              >
                <div className="text-lg mb-1" style={{ color: dna.color }}>
                  {iconMap[dna.icon]}
                </div>
                <p className="text-[10px] text-[#777]">{dna.type}</p>
              </div>
            ))}
          </div>

          <button
            onClick={startTest}
            className="w-full py-4 bg-gradient-to-r from-[#ff6b2b] to-[#ff4500] text-white font-bold rounded-xl text-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            테스트 시작하기
            <ChevronRight className="w-5 h-5" />
          </button>

          <button
            onClick={goToHome}
            className="mt-4 text-[#555] text-xs hover:text-[#888] transition-colors"
          >
            건너뛰고 둘러보기
          </button>
        </div>
      </div>
    );
  }

  // ====== TEST SCREEN ======
  if (phase === "test") {
    const q = testQuestions[currentQ];

    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col">
        {/* Progress Bar */}
        <div className="w-full h-1 bg-[#1a1a1a]">
          <div
            className="h-full bg-gradient-to-r from-[#ff6b2b] to-[#ff4500] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Question Counter */}
        <div className="px-6 pt-6 pb-2 flex items-center justify-between">
          <span className="text-xs text-[#555]">
            <span className="text-[#ff6b2b] font-bold">{currentQ + 1}</span> / {testQuestions.length}
          </span>
          <button onClick={retryTest} className="text-[#555] hover:text-[#888] transition-colors">
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 flex items-center justify-center px-4">
          <div className="max-w-lg w-full">
            {/* Question */}
            <div className={`mb-8 transition-all duration-300 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}>
              <h2 className="text-xl font-bold text-white mb-2">{q.question}</h2>
              {q.subtitle && <p className="text-sm text-[#666]">{q.subtitle}</p>}
            </div>

            {/* Choices */}
            <div className={`space-y-3 transition-all duration-300 ${isTransitioning ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"}`}>
              {q.choices.map((choice, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChoice(idx)}
                  disabled={isTransitioning}
                  className={`w-full text-left px-5 py-4 rounded-xl border transition-all duration-200 ${
                    selectedChoice === idx
                      ? "bg-[#ff6b2b]/10 border-[#ff6b2b]/50 text-white"
                      : "bg-[#141414] border-white/[0.06] text-[#ccc] hover:border-[#ff6b2b]/30 hover:bg-[#1a1a1a]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                      selectedChoice === idx
                        ? "bg-[#ff6b2b] text-white"
                        : "bg-[#222] text-[#666]"
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm">{choice.text}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ====== RESULT SCREEN ======
  if (phase === "result" && resultType) {
    const result = dnaResults[resultType];
    const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
    const sortedScores = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
      .map(([key, val]) => ({
        key: key as DnaTypeKey,
        result: dnaResults[key as DnaTypeKey],
        score: val,
        percent: Math.round((val / totalScore) * 100),
      }));

    return (
      <div className="min-h-screen bg-[#0a0a0a]">
        {/* Hero Section */}
        <div className={`relative overflow-hidden transition-all duration-1000 ${showResultDetail ? "opacity-100" : "opacity-0"}`}>
          {/* Background Glow */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              background: `radial-gradient(ellipse at center top, ${result.color}, transparent 70%)`,
            }}
          />

          <div className="relative max-w-lg mx-auto px-4 pt-16 pb-8 text-center">
            {/* Icon */}
            <div
              className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${result.gradient} flex items-center justify-center mx-auto mb-6 shadow-lg`}
              style={{ boxShadow: `0 8px 32px ${result.color}33` }}
            >
              <div className="text-white">{iconMap[result.icon]}</div>
            </div>

            <p className="text-[#888] text-sm mb-2">당신의 Game DNA는</p>
            <h1 className="text-3xl font-bold text-white mb-1">
              <span style={{ color: result.color }}>{result.type}</span>
            </h1>
            <p className="text-[#666] text-sm mb-6">{result.typeEn}</p>
            <p className="text-[#aaa] text-sm leading-relaxed">{result.detailDescription}</p>
          </div>
        </div>

        {/* Detail Sections */}
        <div className={`max-w-lg mx-auto px-4 pb-20 space-y-6 transition-all duration-1000 delay-300 ${showResultDetail ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          {/* Score Breakdown */}
          <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-5">
            <h3 className="text-sm font-bold text-white mb-4">DNA 성향 분석</h3>
            <div className="space-y-3">
              {sortedScores.map((item, idx) => (
                <div key={item.key} className="flex items-center gap-3">
                  <div className="text-xs w-14 text-right flex-shrink-0" style={{ color: item.result.color }}>
                    {item.result.type}
                  </div>
                  <div className="flex-1 h-2 bg-[#222] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000 ease-out"
                      style={{
                        width: `${item.percent}%`,
                        backgroundColor: item.result.color,
                        transitionDelay: `${idx * 150}ms`,
                      }}
                    />
                  </div>
                  <span className="text-xs text-[#666] w-8">{item.percent}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Strengths */}
          <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-5">
            <h3 className="text-sm font-bold text-white mb-3">당신의 강점</h3>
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

          {/* Preferred Genres */}
          <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-5">
            <h3 className="text-sm font-bold text-white mb-3">선호 장르</h3>
            <div className="flex gap-2">
              {result.preferredGenres.map((g) => (
                <span key={g} className="px-3 py-1.5 text-xs rounded-lg bg-[#1a1a1a] text-[#aaa] border border-white/[0.06]">
                  {g}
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

          {/* Share Card */}
          <div className="pt-2">
            <h3 className="text-sm font-bold text-white mb-4">결과 공유하기</h3>
            <DnaShareCard resultType={resultType} scores={scores} />
          </div>

          {/* CTA Buttons */}
          <div className="space-y-3 pt-4">
            <button
              onClick={goToHome}
              className={`w-full py-4 bg-gradient-to-r ${result.gradient} text-white font-bold rounded-xl text-sm hover:opacity-90 transition-opacity`}
            >
              Game DNA로 게임 탐색하기
            </button>
            <button
              onClick={retryTest}
              className="w-full py-3 bg-[#141414] border border-white/[0.06] text-[#777] rounded-xl text-sm hover:text-white transition-colors flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              다시 테스트하기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

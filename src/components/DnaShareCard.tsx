"use client";

import { useRef, useState } from "react";
import { Download, Link2, Share2, Check, X } from "lucide-react";
import html2canvas from "html2canvas-pro";
import { dnaResults, type DnaTypeKey } from "@/data/dna-test";

interface DnaShareCardProps {
  resultType: DnaTypeKey;
  scores: Record<DnaTypeKey, number>;
}

export default function DnaShareCard({ resultType, scores }: DnaShareCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);
  const [saving, setSaving] = useState(false);

  const result = dnaResults[resultType];
  const totalScore = Object.values(scores).reduce((a, b) => a + b, 0);
  const sortedScores = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .map(([key, val]) => ({
      key: key as DnaTypeKey,
      result: dnaResults[key as DnaTypeKey],
      percent: Math.round((val / totalScore) * 100),
    }));

  // Encode result into shareable URL
  const getShareUrl = () => {
    const data = btoa(JSON.stringify({ t: resultType, s: scores }));
    const base = typeof window !== "undefined" ? window.location.origin : "";
    return `${base}/share/${data}`;
  };

  // Save as image
  const handleSaveImage = async () => {
    if (!cardRef.current || saving) return;
    setSaving(true);
    try {
      const canvas = await html2canvas(cardRef.current, {
        backgroundColor: "#0a0a0a",
        scale: 2,
        useCORS: true,
        logging: false,
      });
      const link = document.createElement("a");
      link.download = `game-dna-${result.type}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    } catch (err) {
      console.error("Image save failed:", err);
    } finally {
      setSaving(false);
    }
  };

  // Copy link
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getShareUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
      const input = document.createElement("input");
      input.value = getShareUrl();
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Share via Web Share API (mobile)
  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `나의 Game DNA: ${result.type} (${result.typeEn})`,
          text: `나의 게이머 성향은 "${result.type}" 타입이에요! ${result.description}`,
          url: getShareUrl(),
        });
      } catch {
        // user cancelled
      }
    } else {
      setShowShareMenu(true);
    }
  };

  // Share to Twitter/X
  const handleShareTwitter = () => {
    const text = encodeURIComponent(
      `나의 Game DNA는 "${result.type}" 타입! 🎮\n${result.description}\n\n나의 게이머 성향을 알아보세요 👇`
    );
    const url = encodeURIComponent(getShareUrl());
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  return (
    <div className="space-y-4">
      {/* Shareable Card */}
      <div
        ref={cardRef}
        className="relative overflow-hidden rounded-2xl border border-white/[0.08]"
        style={{ backgroundColor: "#0a0a0a" }}
      >
        {/* Background glow */}
        <div
          className="absolute inset-0 opacity-15"
          style={{
            background: `radial-gradient(ellipse at center, ${result.color}, transparent 70%)`,
          }}
        />

        <div className="relative p-8 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-5 h-5 rounded-full bg-[#ff6b2b] flex items-center justify-center">
              <span className="text-[8px] font-bold text-white">G</span>
            </div>
            <span className="text-xs font-medium text-[#666]">Game DNA</span>
          </div>

          {/* Type */}
          <p className="text-[#888] text-xs mb-2">나의 게이머 DNA는</p>
          <h2 className="text-2xl font-bold mb-1" style={{ color: result.color }}>
            {result.type}
          </h2>
          <p className="text-[#666] text-xs mb-6">{result.typeEn}</p>

          {/* Description */}
          <p className="text-[#999] text-xs leading-relaxed mb-6 max-w-[280px] mx-auto">
            {result.description}
          </p>

          {/* Score bars */}
          <div className="space-y-2 max-w-[260px] mx-auto mb-6">
            {sortedScores.slice(0, 3).map((item) => (
              <div key={item.key} className="flex items-center gap-2">
                <span className="text-[10px] w-10 text-right" style={{ color: item.result.color }}>
                  {item.result.type}
                </span>
                <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${item.percent}%`, backgroundColor: item.result.color }}
                  />
                </div>
                <span className="text-[10px] text-[#555] w-6">{item.percent}%</span>
              </div>
            ))}
          </div>

          {/* Strengths */}
          <div className="flex flex-wrap justify-center gap-1.5 mb-6">
            {result.strengths.map((s) => (
              <span
                key={s}
                className="px-2 py-1 text-[10px] rounded-full"
                style={{
                  color: result.color,
                  backgroundColor: `${result.color}15`,
                  border: `1px solid ${result.color}25`,
                }}
              >
                {s}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="border-t border-white/[0.06] pt-4">
            <p className="text-[10px] text-[#555]">나도 테스트하기 → game-dna.vercel.app</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        <button
          onClick={handleSaveImage}
          disabled={saving}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#141414] border border-white/[0.06] rounded-xl text-sm text-[#ccc] hover:text-white hover:border-[#ff6b2b]/30 transition-all disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          {saving ? "저장 중..." : "이미지 저장"}
        </button>

        <button
          onClick={handleCopyLink}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#141414] border border-white/[0.06] rounded-xl text-sm text-[#ccc] hover:text-white hover:border-[#ff6b2b]/30 transition-all"
        >
          {copied ? <Check className="w-4 h-4 text-green-400" /> : <Link2 className="w-4 h-4" />}
          {copied ? "복사됨!" : "링크 복사"}
        </button>

        <button
          onClick={handleNativeShare}
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-[#ff6b2b] to-[#ff4500] rounded-xl text-sm text-white font-medium hover:opacity-90 transition-opacity"
        >
          <Share2 className="w-4 h-4" />
          공유하기
        </button>
      </div>

      {/* Share Menu (fallback for desktop) */}
      {showShareMenu && (
        <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-4 space-y-2">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-white">공유하기</span>
            <button onClick={() => setShowShareMenu(false)} className="text-[#555] hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleShareTwitter}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#0a0a0a] hover:bg-[#1a1a1a] transition-colors"
          >
            <span className="text-sm">𝕏</span>
            <span className="text-sm text-[#ccc]">Twitter / X에 공유</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg bg-[#0a0a0a] hover:bg-[#1a1a1a] transition-colors"
          >
            <Link2 className="w-4 h-4 text-[#888]" />
            <span className="text-sm text-[#ccc]">{copied ? "링크 복사됨!" : "링크 복사하기"}</span>
          </button>
        </div>
      )}
    </div>
  );
}

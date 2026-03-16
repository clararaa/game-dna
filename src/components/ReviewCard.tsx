"use client";

import { ThumbsUp, Clock, Star } from "lucide-react";
import type { UserReview } from "@/data/games";

export default function ReviewCard({ review, gameName }: { review: UserReview; gameName?: string }) {
  return (
    <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-5 hover:border-white/[0.1] transition-all">
      <div className="flex items-start gap-3 mb-3">
        <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[#ff6b2b] flex items-center justify-center text-white text-xs font-bold">
          {review.userAvatar}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-white text-sm">{review.userName}</span>
            {review.dnaMatch && (
              <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-[#ff6b2b]/10 text-[#ff6b2b] rounded">
                DNA {review.dnaMatch}%
              </span>
            )}
          </div>
          {gameName && <p className="text-[11px] text-[#666] mt-0.5">{gameName}</p>}
          <div className="flex items-center gap-3 mt-1.5">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < review.rating ? "fill-[#ff6b2b] text-[#ff6b2b]" : "fill-[#2a2a2a] text-[#2a2a2a]"
                  }`}
                />
              ))}
            </div>
            <span className="flex items-center gap-1 text-[11px] text-[#555]">
              <Clock className="w-3 h-3" />
              {review.playtime}
            </span>
          </div>
        </div>
        <span className="text-[11px] text-[#444] flex-shrink-0">{review.date}</span>
      </div>
      <p className="text-sm text-[#bbb] leading-relaxed">{review.content}</p>
      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/[0.04]">
        <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#666] hover:text-[#ff6b2b] hover:bg-[#ff6b2b]/5 rounded-lg transition-all">
          <ThumbsUp className="w-3.5 h-3.5" />
          {review.likes}
        </button>
      </div>
    </div>
  );
}

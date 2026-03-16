"use client";

import Link from "next/link";
import { Star, MessageSquare, Heart } from "lucide-react";
import type { Game } from "@/data/games";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export default function GameCard({ game, rank }: { game: Game; rank?: number }) {
  const [wishlist, setWishlist] = useLocalStorage<number[]>("game-dna-wishlist", []);
  const isWished = wishlist.includes(game.id);

  const toggleWish = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlist((prev) =>
      prev.includes(game.id) ? prev.filter((id) => id !== game.id) : [...prev, game.id]
    );
  };

  return (
    <Link href={`/games/${game.id}`} className="group block">
      <div className="relative bg-[#141414] rounded-lg overflow-hidden hover:ring-1 hover:ring-[#ff6b2b]/30 transition-all duration-300">
        {/* Image */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={game.imageUrl}
            alt={game.titleKo}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
          {rank && (
            <div className="absolute top-2.5 left-2.5 w-8 h-8 rounded-lg bg-[#ff6b2b] flex items-center justify-center text-white text-sm font-black">
              {rank}
            </div>
          )}
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
            {game.platform.slice(0, 2).map((p) => (
              <span
                key={p}
                className="px-1.5 py-0.5 text-[10px] font-medium bg-black/60 backdrop-blur-sm rounded text-white/70"
              >
                {p}
              </span>
            ))}
          </div>
          {/* Wishlist Heart */}
          <button
            onClick={toggleWish}
            className="absolute bottom-2.5 right-2.5 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center hover:bg-black/70 transition-all"
          >
            <Heart
              className={`w-4 h-4 transition-all ${
                isWished ? "fill-[#ff6b2b] text-[#ff6b2b] scale-110" : "text-white/60 hover:text-white"
              }`}
            />
          </button>
        </div>

        {/* Content */}
        <div className="p-3.5">
          <h3 className="font-bold text-white text-[15px] group-hover:text-[#ff6b2b] transition-colors line-clamp-1">
            {game.titleKo}
          </h3>
          <p className="text-[11px] text-[#666] mt-0.5">{game.developer} &middot; {game.releaseYear}</p>

          <div className="flex items-center gap-1.5 mt-2.5">
            <Star className="w-3.5 h-3.5 fill-[#ff6b2b] text-[#ff6b2b]" />
            <span className="text-sm font-bold text-[#ff6b2b]">{game.rating}</span>
            <span className="flex items-center gap-0.5 text-[11px] text-[#555] ml-auto">
              <MessageSquare className="w-3 h-3" />
              {game.reviewCount.toLocaleString()}
            </span>
          </div>

          <div className="flex flex-wrap gap-1 mt-2.5">
            {game.genre.slice(0, 3).map((g) => (
              <span
                key={g}
                className="px-2 py-0.5 text-[10px] font-medium bg-white/[0.06] text-[#aaa] rounded"
              >
                {g}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

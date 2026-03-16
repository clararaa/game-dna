"use client";

import { Heart, Gamepad2 } from "lucide-react";
import GameCard from "@/components/GameCard";
import { games } from "@/data/games";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import Link from "next/link";

export default function WishlistPage() {
  const [wishlist] = useLocalStorage<number[]>("game-dna-wishlist", []);
  const wishedGames = games.filter((g) => wishlist.includes(g.id));

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-6 h-6 text-[#ff6b2b]" />
          <h1 className="text-2xl font-bold text-white">위시리스트</h1>
          <span className="text-sm text-[#555] ml-2">{wishedGames.length}개</span>
        </div>

        {wishedGames.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {wishedGames.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Heart className="w-12 h-12 text-[#333] mx-auto mb-4" />
            <p className="text-[#777] mb-2">아직 찜한 게임이 없습니다</p>
            <p className="text-[#555] text-sm mb-6">게임 카드의 하트를 눌러 위시리스트에 추가해보세요</p>
            <Link
              href="/games"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#ff6b2b] text-white rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <Gamepad2 className="w-4 h-4" />
              게임 둘러보기
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

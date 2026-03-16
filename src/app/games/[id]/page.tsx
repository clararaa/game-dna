"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Star, Clock, Calendar, Code2, Monitor, Tag, MessageSquare, ThumbsUp, Heart, Share2, Eye, BookOpen, Swords, Shield, Lightbulb, Map, Trophy, ChevronRight, Flame } from "lucide-react";
import StarRating from "@/components/StarRating";
import { games, reviews } from "@/data/games";
import { getGuidesForGame, guideCategories, difficultyColors } from "@/data/guides";
import { useLocalStorage } from "@/hooks/useLocalStorage";

const guideCategoryIcons: Record<string, typeof Swords> = {
  boss: Swords, build: Shield, tips: Lightbulb, map: Map, challenge: Trophy,
};

function getTagSimilarity(a: string[], b: string[]) {
  const setA = new Set(a);
  const intersection = b.filter((t) => setA.has(t)).length;
  const union = new Set([...a, ...b]).size;
  return union > 0 ? intersection / union : 0;
}

function getSimilarGames(gameId: number, limit = 6) {
  const game = games.find((g) => g.id === gameId);
  if (!game) return [];
  return games
    .filter((g) => g.id !== gameId)
    .map((g) => {
      const tagScore = getTagSimilarity(game.tags, g.tags) * 3;
      const genreScore = getTagSimilarity(game.genre, g.genre) * 2;
      const devScore = g.developer === game.developer ? 0.5 : 0;
      return { ...g, similarity: tagScore + genreScore + devScore };
    })
    .sort((a, b) => b.similarity - a.similarity)
    .slice(0, limit);
}

export default function GameDetailPage() {
  const params = useParams();
  const gameId = Number(params.id);
  const game = games.find((g) => g.id === gameId);
  const gameReviews = reviews.filter((r) => r.gameId === gameId);
  const similarGames = getSimilarGames(gameId);
  const gameGuides = game ? getGuidesForGame(game.titleKo) : [];

  // Wishlist
  const [wishlist, setWishlist] = useLocalStorage<number[]>("game-dna-wishlist", []);
  const isWished = game ? wishlist.includes(game.id) : false;
  const toggleWish = () => {
    if (!game) return;
    setWishlist((prev) =>
      prev.includes(game.id) ? prev.filter((id) => id !== game.id) : [...prev, game.id]
    );
  };

  // Recently viewed
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage<number[]>("game-dna-recent", []);
  useState(() => {
    if (game) {
      setRecentlyViewed((prev) => {
        const filtered = prev.filter((id) => id !== game.id);
        return [game.id, ...filtered].slice(0, 20);
      });
    }
  });

  const [myRating, setMyRating] = useState(0);
  const [myReview, setMyReview] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);

  if (!game) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center">
        <p className="text-[#555]">게임을 찾을 수 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Hero */}
      <div className="relative h-[350px] overflow-hidden">
        <img src={game.imageUrl} alt={game.titleKo} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/80 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
        <Link href="/games" className="inline-flex items-center gap-1.5 text-sm text-[#777] hover:text-white mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" /> 목록으로
        </Link>

        <div className="grid lg:grid-cols-[1fr,340px] gap-8">
          {/* Main */}
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white mb-1">{game.titleKo}</h1>
            <p className="text-sm text-[#666] mb-4">{game.title}</p>

            <div className="flex items-center gap-4 mb-6 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-[#ff6b2b] text-[#ff6b2b]" />
                <span className="text-xl font-black text-[#ff6b2b]">{game.rating}</span>
                <span className="text-sm text-[#555]">/ 5.0</span>
              </div>
              <span className="text-sm text-[#555]">{game.reviewCount.toLocaleString()} 리뷰</span>
            </div>

            <p className="text-[#999] leading-relaxed mb-6">{game.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {game.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 text-xs font-medium bg-white/[0.04] text-[#aaa] border border-white/[0.06] rounded-lg">
                  #{tag}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 mb-10">
              <button
                onClick={() => setShowReviewForm(!showReviewForm)}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#ff6b2b] hover:bg-[#ff8f5e] text-white font-semibold rounded-xl text-sm transition-colors"
              >
                <Star className="w-4 h-4" />
                평가하기
              </button>
              <button
                onClick={toggleWish}
                className={`flex items-center gap-2 px-5 py-2.5 border rounded-xl text-sm transition-all ${
                  isWished
                    ? "bg-[#ff6b2b]/10 border-[#ff6b2b]/30 text-[#ff6b2b]"
                    : "bg-[#1a1a1a] border-white/[0.06] text-[#ccc] hover:text-white"
                }`}
              >
                <Heart className={`w-4 h-4 ${isWished ? "fill-[#ff6b2b]" : ""}`} />
                {isWished ? "찜 완료" : "찜하기"}
              </button>
              <button className="flex items-center gap-2 px-4 py-2.5 bg-[#1a1a1a] border border-white/[0.06] text-[#ccc] hover:text-white rounded-xl text-sm transition-colors">
                <Share2 className="w-4 h-4" />
              </button>
            </div>

            {/* Review Form */}
            {showReviewForm && (
              <div className="bg-[#141414] border border-white/[0.06] rounded-xl p-6 mb-8 animate-fade-in">
                <h3 className="font-bold text-white mb-4">리뷰 작성</h3>
                <div className="mb-4">
                  <p className="text-sm text-[#777] mb-2">별점</p>
                  <StarRating rating={myRating} size="lg" interactive onChange={setMyRating} />
                </div>
                <textarea
                  value={myReview}
                  onChange={(e) => setMyReview(e.target.value)}
                  placeholder="이 게임에 대한 솔직한 리뷰를 남겨주세요..."
                  rows={4}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-white/[0.06] rounded-xl text-sm text-white placeholder-[#444] focus:outline-none focus:border-[#ff6b2b]/30 resize-none transition-colors"
                />
                <div className="flex justify-end gap-2 mt-3">
                  <button
                    onClick={() => setShowReviewForm(false)}
                    className="px-4 py-2 text-sm text-[#777] hover:text-white transition-colors"
                  >
                    취소
                  </button>
                  <button className="px-5 py-2 bg-[#ff6b2b] hover:bg-[#ff8f5e] text-white text-sm font-semibold rounded-lg transition-colors">
                    등록
                  </button>
                </div>
              </div>
            )}

            {/* Reviews */}
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-white mb-5">
                <MessageSquare className="w-5 h-5 text-[#ff6b2b]" />
                리뷰 ({gameReviews.length})
              </h3>

              {gameReviews.length > 0 ? (
                <div className="space-y-4">
                  {gameReviews.map((review) => (
                    <div key={review.id} className="bg-[#141414] border border-white/[0.04] rounded-xl p-5">
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-9 h-9 rounded-full bg-[#ff6b2b] flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {review.userAvatar}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-white text-sm">{review.userName}</span>
                            {review.dnaMatch && (
                              <span className="px-1.5 py-0.5 text-[10px] font-bold bg-[#ff6b2b]/10 text-[#ff6b2b] rounded">DNA {review.dnaMatch}%</span>
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-1">
                            <div className="flex gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star key={i} className={`w-3.5 h-3.5 ${i < review.rating ? "fill-[#ff6b2b] text-[#ff6b2b]" : "fill-[#222] text-[#222]"}`} />
                              ))}
                            </div>
                            <span className="text-[11px] text-[#555] flex items-center gap-1">
                              <Clock className="w-3 h-3" /> {review.playtime}
                            </span>
                          </div>
                        </div>
                        <span className="text-[11px] text-[#444]">{review.date}</span>
                      </div>
                      <p className="text-sm text-[#bbb] leading-relaxed">{review.content}</p>
                      <button className="flex items-center gap-1.5 mt-3 pt-3 border-t border-white/[0.04] text-xs text-[#555] hover:text-[#ff6b2b] transition-colors">
                        <ThumbsUp className="w-3.5 h-3.5" /> {review.likes}
                      </button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-10 bg-[#141414] rounded-xl border border-white/[0.04]">
                  <MessageSquare className="w-8 h-8 text-[#333] mx-auto mb-3" />
                  <p className="text-sm text-[#555]">아직 리뷰가 없습니다. 첫 리뷰를 작성해보세요!</p>
                </div>
              )}
            </div>

            {/* Game Guides */}
            {gameGuides.length > 0 && (
              <div className="mt-10">
                <div className="flex items-center justify-between mb-5">
                  <h3 className="flex items-center gap-2 text-lg font-bold text-white">
                    <BookOpen className="w-5 h-5 text-[#ff6b2b]" />
                    공략 ({gameGuides.length})
                  </h3>
                  <Link href="/community" className="flex items-center gap-1 text-xs text-[#666] hover:text-[#ff6b2b] transition-colors">
                    전체 공략 보기 <ChevronRight className="w-3 h-3" />
                  </Link>
                </div>
                <div className="space-y-3">
                  {gameGuides.map((guide) => {
                    const cat = guideCategories.find((c) => c.key === guide.category);
                    const CatIcon = guideCategoryIcons[guide.category] || BookOpen;
                    return (
                      <div key={guide.id} className="bg-[#141414] border border-white/[0.04] rounded-xl p-4 hover:border-white/[0.08] transition-all cursor-pointer">
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: `${cat?.color || "#ff6b2b"}20` }}>
                            <CatIcon className="w-4 h-4" style={{ color: cat?.color || "#ff6b2b" }} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                              {guide.hot && <Flame className="w-3 h-3 text-[#ff6b2b]" />}
                              <span className="px-1.5 py-0.5 text-[10px] font-medium rounded" style={{ background: `${cat?.color}15`, color: cat?.color }}>
                                {cat?.label}
                              </span>
                              <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${difficultyColors[guide.difficulty]}`}>
                                {guide.difficulty}
                              </span>
                              <h4 className="font-bold text-white text-sm">{guide.title}</h4>
                            </div>
                            <p className="text-xs text-[#777] line-clamp-1 mb-1.5">{guide.preview}</p>
                            <div className="flex items-center gap-3 text-[11px] text-[#555]">
                              <span>{guide.author}</span>
                              <span>{guide.timeAgo}</span>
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
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className="bg-[#141414] border border-white/[0.04] rounded-xl p-5">
              <h3 className="font-bold text-white text-sm mb-4">게임 정보</h3>
              <div className="space-y-3">
                {[
                  { icon: Code2, label: "개발사", value: game.developer },
                  { icon: Calendar, label: "출시년도", value: String(game.releaseYear) },
                  { icon: Monitor, label: "플랫폼", value: game.platform.join(", ") },
                  { icon: Tag, label: "장르", value: game.genre.join(", ") },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <item.icon className="w-4 h-4 text-[#555] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[11px] text-[#555]">{item.label}</p>
                      <p className="text-sm text-[#ccc]">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Similar Games - Tag-based */}
            <div className="bg-[#141414] border border-white/[0.04] rounded-xl p-5">
              <h3 className="font-bold text-white text-sm mb-1">이 게임이 좋다면</h3>
              <p className="text-[10px] text-[#555] mb-4">태그 & 장르 유사도 기반 추천</p>
              <div className="space-y-3">
                {similarGames.slice(0, 5).map((g) => (
                  <Link key={g.id} href={`/games/${g.id}`} className="flex items-center gap-3 group">
                    <img src={g.imageUrl} alt={g.titleKo} className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-[#ccc] group-hover:text-[#ff6b2b] transition-colors line-clamp-1">{g.titleKo}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <Star className="w-3 h-3 fill-[#ff6b2b] text-[#ff6b2b]" />
                        <span className="text-xs text-[#777]">{g.rating}</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-[#555] flex-shrink-0">
                      {Math.round(g.similarity * 18)}% 유사
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-20" />
    </div>
  );
}

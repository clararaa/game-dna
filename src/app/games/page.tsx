"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal, Gamepad2, ChevronLeft, ChevronRight, Star } from "lucide-react";
import GameCard from "@/components/GameCard";
import { games } from "@/data/games";

const genres = ["전체", "RPG", "액션", "어드벤처", "슈팅", "플랫포머", "퍼즐", "전략", "시뮬레이션", "인디", "턴제전략", "전술", "격투", "아케이드"];
const platforms = ["전체", "PC", "PS5", "PS4", "Xbox Series", "Xbox One", "Nintendo Switch", "Mac", "Mobile"];
const sortOptions = ["평점순", "리뷰순", "최신순", "이름순"];
const PAGE_SIZE = 24;

export default function GamesPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("전체");
  const [selectedPlatform, setSelectedPlatform] = useState("전체");
  const [selectedSort, setSelectedSort] = useState("평점순");
  const [page, setPage] = useState(1);
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const autocompleteResults = search.length >= 1
    ? games
        .filter((g) =>
          g.titleKo.toLowerCase().includes(search.toLowerCase()) ||
          g.title.toLowerCase().includes(search.toLowerCase()) ||
          g.developer.toLowerCase().includes(search.toLowerCase())
        )
        .slice(0, 8)
    : [];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowAutocomplete(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filtered = games
    .filter((g) => {
      const matchSearch = g.titleKo.includes(search) || g.title.toLowerCase().includes(search.toLowerCase()) || g.developer.includes(search);
      const matchGenre = selectedGenre === "전체" || g.genre.includes(selectedGenre);
      const matchPlatform = selectedPlatform === "전체" || g.platform.some((p) => p.includes(selectedPlatform === "전체" ? "" : selectedPlatform));
      return matchSearch && matchGenre && matchPlatform;
    })
    .sort((a, b) => {
      if (selectedSort === "평점순") return b.rating - a.rating;
      if (selectedSort === "리뷰순") return b.reviewCount - a.reviewCount;
      if (selectedSort === "최신순") return b.releaseYear - a.releaseYear;
      return a.titleKo.localeCompare(b.titleKo);
    });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-3 mb-8">
          <Gamepad2 className="w-6 h-6 text-[#ff6b2b]" />
          <h1 className="text-2xl font-bold text-white">게임 목록</h1>
          <span className="text-sm text-[#555] ml-2">{filtered.length}개</span>
        </div>

        {/* Search with Autocomplete */}
        <div className="relative mb-6" ref={searchRef}>
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#444] z-10" />
          <input
            type="text"
            placeholder="게임 이름, 개발사로 검색"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); setShowAutocomplete(true); }}
            onFocus={() => search.length >= 1 && setShowAutocomplete(true)}
            className="w-full pl-12 pr-4 py-3.5 bg-[#141414] border border-white/[0.06] rounded-xl text-white placeholder-[#444] focus:outline-none focus:border-[#ff6b2b]/30 transition-colors"
          />
          {showAutocomplete && autocompleteResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-[#1a1a1a] border border-white/[0.08] rounded-xl overflow-hidden shadow-2xl z-50">
              {autocompleteResults.map((g) => (
                <button
                  key={g.id}
                  onClick={() => {
                    setShowAutocomplete(false);
                    router.push(`/games/${g.id}`);
                  }}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/[0.04] transition-colors text-left"
                >
                  <img src={g.imageUrl} alt={g.titleKo} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white truncate">{g.titleKo}</p>
                    <p className="text-[11px] text-[#666] truncate">{g.developer} &middot; {g.releaseYear}</p>
                  </div>
                  <div className="flex items-center gap-1 flex-shrink-0">
                    <Star className="w-3 h-3 fill-[#ff6b2b] text-[#ff6b2b]" />
                    <span className="text-xs text-[#777]">{g.rating}</span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Filters */}
        <div className="space-y-4 mb-8">
          {/* Genre pills */}
          <div>
            <div className="flex items-center gap-2 mb-2.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#555]" />
              <span className="text-xs font-medium text-[#555]">장르</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {genres.map((g) => (
                <button
                  key={g}
                  onClick={() => { setSelectedGenre(g); setPage(1); }}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all ${
                    selectedGenre === g
                      ? "bg-[#ff6b2b] text-white"
                      : "bg-[#1a1a1a] text-[#777] hover:text-white border border-white/[0.06]"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Platform + Sort */}
          <div className="flex flex-wrap gap-6">
            <div>
              <span className="text-xs font-medium text-[#555] mb-2 block">플랫폼</span>
              <div className="flex flex-wrap gap-1.5">
                {platforms.map((p) => (
                  <button
                    key={p}
                    onClick={() => { setSelectedPlatform(p); setPage(1); }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                      selectedPlatform === p
                        ? "bg-[#ff6b2b] text-white"
                        : "bg-[#1a1a1a] text-[#777] hover:text-white border border-white/[0.06]"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <span className="text-xs font-medium text-[#555] mb-2 block">정렬</span>
              <div className="flex gap-1.5">
                {sortOptions.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setSelectedSort(s); setPage(1); }}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                      selectedSort === s
                        ? "bg-[#ff6b2b] text-white"
                        : "bg-[#1a1a1a] text-[#777] hover:text-white border border-white/[0.06]"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Game Grid */}
        {filtered.length > 0 ? (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {paginated.map((game, i) => (
                <GameCard key={game.id} game={game} rank={selectedSort === "평점순" ? (page - 1) * PAGE_SIZE + i + 1 : undefined} />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-2 rounded-lg bg-[#1a1a1a] text-[#777] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed border border-white/[0.06] transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
                  .map((p, idx, arr) => (
                    <span key={p} className="flex items-center gap-2">
                      {idx > 0 && arr[idx - 1] !== p - 1 && (
                        <span className="text-[#555] text-xs">...</span>
                      )}
                      <button
                        onClick={() => setPage(p)}
                        className={`w-9 h-9 rounded-lg text-xs font-medium transition-all ${
                          page === p
                            ? "bg-[#ff6b2b] text-white"
                            : "bg-[#1a1a1a] text-[#777] hover:text-white border border-white/[0.06]"
                        }`}
                      >
                        {p}
                      </button>
                    </span>
                  ))}
                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-2 rounded-lg bg-[#1a1a1a] text-[#777] hover:text-white disabled:opacity-30 disabled:cursor-not-allowed border border-white/[0.06] transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-20">
            <Gamepad2 className="w-12 h-12 text-[#333] mx-auto mb-4" />
            <p className="text-[#555]">검색 결과가 없습니다</p>
          </div>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { Dna, Search, Menu, X, Gamepad2, Sparkles, Users, User, Heart } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navItems = [
    { href: "/games", label: "게임", icon: Gamepad2 },
    { href: "/wishlist", label: "찜", icon: Heart },
    { href: "/recommend", label: "추천", icon: Sparkles },
    { href: "/community", label: "커뮤니티", icon: Users },
    { href: "/profile", label: "MY", icon: User },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group flex-shrink-0">
            <Dna className="w-7 h-7 text-[#ff6b2b] group-hover:text-[#ff8f5e] transition-colors" />
            <span className="text-lg font-extrabold text-white tracking-tight">
              GAME <span className="text-[#ff6b2b]">DNA</span>
            </span>
          </Link>

          {/* Nav - Desktop */}
          <nav className="hidden md:flex items-center gap-0.5 ml-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-4 py-2 text-[13px] font-medium text-[#999] hover:text-white transition-colors rounded-lg hover:bg-white/[0.04]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Search + Profile */}
          <div className="hidden md:flex items-center gap-3 ml-auto">
            <div className={`relative transition-all duration-300 ${searchFocused ? "w-72" : "w-52"}`}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]" />
              <input
                type="text"
                placeholder="게임, 장르, 태그 검색"
                className="w-full pl-9 pr-4 py-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ff6b2b]/40 focus:bg-[#1e1e1e] transition-all"
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
              />
            </div>
            <Link
              href="/profile"
              className="flex items-center justify-center w-8 h-8 rounded-full bg-[#ff6b2b] text-white text-xs font-bold hover:bg-[#ff8f5e] transition-colors"
            >
              DS
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden p-2 text-[#999] hover:text-white"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-white/[0.06] mt-2 pt-3 animate-fade-in">
            <div className="relative mb-3">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]" />
              <input
                type="text"
                placeholder="게임, 장르, 태그 검색"
                className="w-full pl-9 pr-4 py-2.5 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg text-sm text-white placeholder-[#555] focus:outline-none focus:border-[#ff6b2b]/40"
              />
            </div>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-[#ccc] hover:text-white hover:bg-white/[0.04] rounded-lg"
                onClick={() => setMenuOpen(false)}
              >
                <item.icon className="w-4 h-4 text-[#666]" />
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

/**
 * IGDB Seed Script
 * Fetches real game data from IGDB and generates src/data/games.ts
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const CLIENT_ID = "pjaxha917ljmhi1rmkedqpz3y6ifxc";
const CLIENT_SECRET = "eja41cabrbc4wga4i17bxci2eb0jkk";

// Genre mapping: IGDB English → Korean
const genreMap = {
  "Role-playing (RPG)": "RPG",
  "Hack and slash/Beat 'em up": "액션",
  "Adventure": "어드벤처",
  "Shooter": "슈팅",
  "Platform": "플랫포머",
  "Puzzle": "퍼즐",
  "Racing": "레이싱",
  "Sport": "스포츠",
  "Strategy": "전략",
  "Turn-based strategy (TBS)": "턴제전략",
  "Real Time Strategy (RTS)": "실시간전략",
  "Tactical": "전술",
  "Simulator": "시뮬레이션",
  "Indie": "인디",
  "Arcade": "아케이드",
  "Fighting": "격투",
  "Music": "음악",
  "Card & Board Game": "카드/보드게임",
  "MOBA": "MOBA",
  "Point-and-click": "포인트앤클릭",
  "Visual Novel": "비주얼노벨",
  "Quiz/Trivia": "퀴즈",
};

// Platform mapping
const platformMap = {
  "PC (Microsoft Windows)": "PC",
  "PlayStation 5": "PS5",
  "PlayStation 4": "PS4",
  "Xbox Series X|S": "Xbox Series",
  "Xbox One": "Xbox One",
  "Nintendo Switch": "Nintendo Switch",
  "Mac": "Mac",
  "Linux": "Linux",
  "iOS": "Mobile",
  "Android": "Mobile",
  "PlayStation 3": "PS3",
  "Xbox 360": "Xbox 360",
  "Wii U": "Wii U",
  "Nintendo 3DS": "3DS",
};

// Theme → tag mapping
const themeTagMap = {
  "Action": "액션",
  "Fantasy": "판타지",
  "Science fiction": "SF",
  "Horror": "공포",
  "Thriller": "스릴러",
  "Survival": "서바이벌",
  "Historical": "역사",
  "Stealth": "스텔스",
  "Comedy": "코미디",
  "Open world": "오픈월드",
  "Warfare": "전쟁",
  "Mystery": "미스터리",
  "Romance": "로맨스",
  "Sandbox": "샌드박스",
  "Educational": "교육",
  "Kids": "키즈",
  "Party": "파티",
  "4X (explore, expand, exploit, and exterminate)": "4X",
  "Erotic": "성인",
  "Non-fiction": "논픽션",
  "Business": "경영",
};

// Game mode → tag mapping
const gameModeTagMap = {
  "Single player": "싱글플레이",
  "Multiplayer": "멀티플레이",
  "Co-operative": "협동",
  "Split screen": "스플릿스크린",
  "Massively Multiplayer Online (MMO)": "MMO",
  "Battle Royale": "배틀로얄",
};

// Korean game studios to search for
const koreanStudios = [
  "Nexon", "NCSoft", "Smilegate", "Pearl Abyss", "Krafton", "Netmarble",
  "Com2uS", "Kakao Games", "Neowiz", "Devsisters", "Shift Up",
  "NAT Games", "XLGAMES", "Hanbitsoft", "Gravity", "Webzen",
  "IMC Games", "Bluehole", "Lionheart Studio", "Project Moon",
  "Team Cherry", "Naddic Games", "Action Square", "Hybe IM",
  "Thirdverse", "Drinkbox Studios", "Daybreak Games",
];

// Games popular in Korea - search by name to fetch from IGDB
const koreanPopularGames = [
  // Korean-developed
  "PUBG: Battlegrounds", "Lost Ark", "Black Desert Online", "MapleStory",
  "Dungeon Fighter Online", "Lineage", "Lineage 2", "Lineage W",
  "Maplestory 2", "Ragnarok Online", "Sudden Attack",
  "CrossFire", "Aion", "TERA", "Blade & Soul",
  "V4", "Odin: Valhalla Rising", "Tower of Fantasy",
  "Dave the Diver", "Lies of P", "Stellar Blade",
  "DokeV", "The First Descendant", "Nikke: Goddess of Victory",
  "Limbus Company", "Lobotomy Corporation", "Library of Ruina",
  "Cookie Run: Kingdom", "Summoners War", "Seven Knights",
  "Tree of Savior", "ArcheAge", "Vindictus", "Closers",
  "KartRider: Drift", "Cyphers", "Elsword", "Mabinogi",
  "Throne and Liberty", "Veiled Experts", "Project HP",
  "Inzoi",
  // Popular in Korea (non-Korean)
  "League of Legends", "Valorant", "Overwatch 2", "Overwatch",
  "Minecraft", "Fortnite", "Apex Legends", "Genshin Impact",
  "Honkai: Star Rail", "Zenless Zone Zero",
  "Elden Ring", "Dark Souls III", "Sekiro: Shadows Die Twice", "Bloodborne",
  "Monster Hunter: World", "Monster Hunter Rise",
  "Final Fantasy XIV Online", "Final Fantasy XVI", "Final Fantasy VII Remake",
  "Persona 5 Royal", "NieR: Automata",
  "Baldur's Gate 3", "Cyberpunk 2077", "Stardew Valley",
  "The Legend of Zelda: Tears of the Kingdom", "The Legend of Zelda: Breath of the Wild",
  "Animal Crossing: New Horizons", "Super Mario Odyssey",
  "God of War Ragnarök", "God of War", "Ghost of Tsushima",
  "The Last of Us Part I", "The Last of Us Part II",
  "Horizon Zero Dawn", "Horizon Forbidden West",
  "Red Dead Redemption 2", "Death Stranding",
  "Resident Evil Village", "Resident Evil 4",
  "Palworld", "Lethal Company", "Content Warning",
  "Among Us", "Fall Guys", "It Takes Two",
  "Diablo IV", "Path of Exile", "Path of Exile 2",
  "World of Warcraft", "Destiny 2",
  "Counter-Strike 2", "Dota 2", "Teamfight Tactics",
  "Starcraft II: Wings of Liberty", "Starcraft: Remastered",
  "Hades", "Hades II", "Hollow Knight", "Celeste",
  "Black Myth: Wukong", "Metaphor: ReFantazio",
  "Astro Bot", "Stellar Blade",
  "FIFA 23", "EA Sports FC 24", "NBA 2K24",
  "Slay the Spire", "Returnal", "Outer Wilds",
  "Undertale", "Terraria", "Factorio", "Satisfactory",
  "Subnautica", "Valheim",
  "Tekken 8", "Street Fighter 6", "Mortal Kombat 1",
  "Armored Core VI: Fires of Rubicon", "Metal Gear Solid V: The Phantom Pain",
  "Dragon's Dogma 2",
  "Wuthering Waves", "Blue Archive", "Fate/Grand Order",
  "Arknights", "Reverse: 1999",
];

// Korean title mapping for popular games
const koreanTitles = {
  // Korean-developed games
  "PUBG: Battlegrounds": "배틀그라운드",
  "PlayerUnknown's Battlegrounds": "배틀그라운드",
  "Lost Ark": "로스트아크",
  "Black Desert Online": "검은사막",
  "Black Desert": "검은사막",
  "MapleStory": "메이플스토리",
  "Maplestory 2": "메이플스토리 2",
  "Dungeon Fighter Online": "던전앤파이터",
  "Lineage": "리니지",
  "Lineage II": "리니지 2",
  "Lineage 2": "리니지 2",
  "Lineage W": "리니지W",
  "Ragnarok Online": "라그나로크 온라인",
  "Sudden Attack": "서든어택",
  "CrossFire": "크로스파이어",
  "Aion": "아이온",
  "TERA": "테라",
  "Blade & Soul": "블레이드 앤 소울",
  "V4": "V4",
  "Dave the Diver": "데이브 더 다이버",
  "Lies of P": "라이즈 오브 피",
  "Stellar Blade": "스텔라 블레이드",
  "DokeV": "도케비",
  "The First Descendant": "퍼스트 디센던트",
  "NIKKE: Goddess of Victory": "승리의 여신: 니케",
  "Goddess of Victory: Nikke": "승리의 여신: 니케",
  "Limbus Company": "림버스 컴퍼니",
  "Lobotomy Corporation": "로보토미 코퍼레이션",
  "Library of Ruina": "라이브러리 오브 루이나",
  "Cookie Run: Kingdom": "쿠키런: 킹덤",
  "Summoners War": "서머너즈 워",
  "Seven Knights": "세븐나이츠",
  "Tree of Savior": "트리 오브 세이비어",
  "ArcheAge": "아키에이지",
  "Vindictus": "마비노기 영웅전",
  "Closers": "클로저스",
  "KartRider: Drift": "카트라이더: 드리프트",
  "Cyphers": "사이퍼즈",
  "Elsword": "엘소드",
  "Mabinogi": "마비노기",
  "Throne and Liberty": "쓰론 앤 리버티",
  "Inzoi": "인조이",
  // Popular non-Korean games (Korean market titles)
  "League of Legends": "리그 오브 레전드",
  "Valorant": "발로란트",
  "VALORANT": "발로란트",
  "Overwatch 2": "오버워치 2",
  "Overwatch": "오버워치",
  "Minecraft": "마인크래프트",
  "Fortnite": "포트나이트",
  "Apex Legends": "에이펙스 레전드",
  "Genshin Impact": "원신",
  "Honkai: Star Rail": "붕괴: 스타레일",
  "Zenless Zone Zero": "젠레스 존 제로",
  "Elden Ring": "엘든 링",
  "Dark Souls III": "다크 소울 3",
  "Dark Souls": "다크 소울",
  "Sekiro: Shadows Die Twice": "세키로: 섀도우 다이 트와이스",
  "Bloodborne": "블러드본",
  "Monster Hunter: World": "몬스터 헌터: 월드",
  "Monster Hunter Rise": "몬스터 헌터 라이즈",
  "Final Fantasy XIV Online": "파이널 판타지 14",
  "Final Fantasy XVI": "파이널 판타지 16",
  "Final Fantasy VII Remake": "파이널 판타지 7 리메이크",
  "Persona 5 Royal": "페르소나 5 로얄",
  "NieR: Automata": "니어: 오토마타",
  "Baldur's Gate 3": "발더스 게이트 3",
  "Cyberpunk 2077": "사이버펑크 2077",
  "Stardew Valley": "스타듀 밸리",
  "The Legend of Zelda: Tears of the Kingdom": "젤다의 전설: 티어스 오브 더 킹덤",
  "The Legend of Zelda: Breath of the Wild": "젤다의 전설: 브레스 오브 더 와일드",
  "Animal Crossing: New Horizons": "모여봐요 동물의 숲",
  "Super Mario Odyssey": "슈퍼 마리오 오디세이",
  "God of War Ragnarök": "갓 오브 워 라그나로크",
  "God of War": "갓 오브 워",
  "Ghost of Tsushima": "고스트 오브 쓰시마",
  "The Last of Us Part I": "더 라스트 오브 어스 파트 1",
  "The Last of Us Part II": "더 라스트 오브 어스 파트 2",
  "Horizon Zero Dawn": "호라이즌 제로 던",
  "Horizon Forbidden West": "호라이즌 포비든 웨스트",
  "Red Dead Redemption 2": "레드 데드 리뎀션 2",
  "Death Stranding": "데스 스트랜딩",
  "Resident Evil Village": "바이오하자드 빌리지",
  "Resident Evil 4": "바이오하자드 4",
  "Palworld": "팰월드",
  "Lethal Company": "리썰 컴퍼니",
  "Among Us": "어몽 어스",
  "Fall Guys": "폴 가이즈",
  "It Takes Two": "잇 테이크 투",
  "Diablo IV": "디아블로 4",
  "Diablo III": "디아블로 3",
  "Path of Exile": "패스 오브 엑자일",
  "Path of Exile 2": "패스 오브 엑자일 2",
  "World of Warcraft": "월드 오브 워크래프트",
  "Destiny 2": "데스티니 2",
  "Counter-Strike 2": "카운터 스트라이크 2",
  "Dota 2": "도타 2",
  "Teamfight Tactics": "전략적 팀 전투",
  "StarCraft II: Wings of Liberty": "스타크래프트 2",
  "StarCraft: Remastered": "스타크래프트: 리마스터",
  "Hades": "하데스",
  "Hades II": "하데스 2",
  "Hollow Knight": "할로우 나이트",
  "Celeste": "셀레스트",
  "Black Myth: Wukong": "흑신화: 오공",
  "Metaphor: ReFantazio": "메타포: 리판타지오",
  "Astro Bot": "아스트로 봇",
  "EA Sports FC 24": "EA 스포츠 FC 24",
  "FIFA 23": "피파 23",
  "NBA 2K24": "NBA 2K24",
  "Slay the Spire": "슬레이 더 스파이어",
  "Returnal": "리터널",
  "Outer Wilds": "아우터 와일즈",
  "Undertale": "언더테일",
  "Terraria": "테라리아",
  "Factorio": "팩토리오",
  "Satisfactory": "새티스팩토리",
  "Subnautica": "서브노티카",
  "Valheim": "발하임",
  "Tekken 8": "철권 8",
  "Tekken 7": "철권 7",
  "Street Fighter 6": "스트리트 파이터 6",
  "Mortal Kombat 1": "모탈 컴뱃 1",
  "Armored Core VI: Fires of Rubicon": "아머드 코어 6",
  "Metal Gear Solid V: The Phantom Pain": "메탈 기어 솔리드 5",
  "Dragon's Dogma 2": "드래곤즈 도그마 2",
  "Wuthering Waves": "명조: 워더링 웨이브즈",
  "Blue Archive": "블루 아카이브",
  "Arknights": "명일방주",
  "Portal 2": "포탈 2",
  "Disco Elysium": "디스코 엘리시움",
  "Cuphead": "컵헤드",
  "Inside": "인사이드",
  "Ori and the Will of the Wisps": "오리와 도깨비불의 의지",
  "Metroid Dread": "메트로이드 드레드",
  "Halo Infinite": "헤일로 인피니트",
  "Mass Effect Legendary Edition": "매스 이펙트 레전더리 에디션",
  "Star Wars Jedi: Survivor": "스타워즈 제다이: 서바이버",
  "Dragon Age: The Veilguard": "드래곤 에이지: 베일가드",
  "Divinity: Original Sin 2": "디비니티: 오리지널 신 2",
  "The Witcher 3: Wild Hunt": "더 위쳐 3: 와일드 헌트",
};

async function getAccessToken() {
  const res = await fetch("https://id.twitch.tv/oauth2/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      grant_type: "client_credentials",
    }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Token failed (${res.status}): ${text}`);
  }

  const data = await res.json();
  console.log("✅ Access token acquired");
  return data.access_token;
}

async function fetchIGDB(token, endpoint, body) {
  const res = await fetch(`https://api.igdb.com/v4/${endpoint}`, {
    method: "POST",
    headers: {
      "Client-ID": CLIENT_ID,
      Authorization: `Bearer ${token}`,
      "Content-Type": "text/plain",
    },
    body,
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`IGDB ${endpoint} failed (${res.status}): ${text}`);
  }

  return res.json();
}

function mapGenres(genres) {
  if (!genres) return [];
  return genres
    .map((g) => genreMap[g.name] || g.name)
    .filter((v, i, a) => a.indexOf(v) === i);
}

function mapPlatforms(platforms) {
  if (!platforms) return [];
  return platforms
    .map((p) => platformMap[p.name] || p.name)
    .filter((v, i, a) => a.indexOf(v) === i);
}

function getDeveloper(companies) {
  if (!companies) return "Unknown";
  const dev = companies.find((c) => c.developer);
  return dev?.company?.name || companies[0]?.company?.name || "Unknown";
}

function getTags(game) {
  const tags = [];
  if (game.themes) {
    game.themes.forEach((t) => {
      const mapped = themeTagMap[t.name];
      if (mapped) tags.push(mapped);
    });
  }
  if (game.game_modes) {
    game.game_modes.forEach((m) => {
      const mapped = gameModeTagMap[m.name];
      if (mapped) tags.push(mapped);
    });
  }
  return tags.slice(0, 5);
}

function getCoverUrl(game) {
  if (game.cover?.image_id) {
    return `https://images.igdb.com/igdb/image/upload/t_cover_big/${game.cover.image_id}.jpg`;
  }
  return "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop";
}

function getReleaseYear(game) {
  if (game.first_release_date) {
    return new Date(game.first_release_date * 1000).getFullYear();
  }
  return 2024;
}

function getRating(game) {
  const r = game.total_rating || game.rating || 80;
  return Math.round((r / 20) * 10) / 10; // Convert 0-100 to 0-5 scale
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function searchGamesByName(token, names) {
  const results = [];
  // Batch search in chunks of 10 names
  for (let i = 0; i < names.length; i += 10) {
    const batch = names.slice(i, i + 10);
    const searchNames = batch.map((n) => `"${n.replace(/"/g, '\\"')}"`).join(",");
    try {
      const data = await fetchIGDB(
        token,
        "games",
        `fields name,summary,rating,total_rating,total_rating_count,
                genres.name,platforms.name,
                involved_companies.company.name,involved_companies.developer,
                cover.image_id,first_release_date,
                themes.name,game_modes.name;
        where name = (${searchNames}) & cover != null;
        limit 50;`
      );
      results.push(...data);
    } catch (e) {
      console.log(`  ⚠️ Batch search failed: ${e.message}`);
    }
    if (i + 10 < names.length) await sleep(300);
  }
  return results;
}

async function searchGamesByCompany(token, companyName) {
  try {
    // First find the company
    const companies = await fetchIGDB(
      token,
      "companies",
      `fields id,name; where name ~ *"${companyName}"*; limit 5;`
    );
    if (companies.length === 0) return [];

    const companyIds = companies.map((c) => c.id).join(",");

    // Then find games by that company
    const involvedCompanies = await fetchIGDB(
      token,
      "involved_companies",
      `fields game; where company = (${companyIds}) & developer = true; limit 50;`
    );
    if (involvedCompanies.length === 0) return [];

    const gameIds = involvedCompanies.map((ic) => ic.game).join(",");

    const games = await fetchIGDB(
      token,
      "games",
      `fields name,summary,rating,total_rating,total_rating_count,
              genres.name,platforms.name,
              involved_companies.company.name,involved_companies.developer,
              cover.image_id,first_release_date,
              themes.name,game_modes.name;
      where id = (${gameIds}) & cover != null;
      limit 50;`
    );
    return games;
  } catch (e) {
    console.log(`  ⚠️ Company search failed for ${companyName}: ${e.message}`);
    return [];
  }
}

async function main() {
  console.log("🎮 IGDB Seed Script Starting (Korea-focused)...\n");

  const token = await getAccessToken();
  const allGames = new Map(); // igdbId -> game to deduplicate

  // 1. Fetch Korean-developed games
  console.log("🇰🇷 Fetching Korean studio games...");
  for (const studio of koreanStudios) {
    const studioGames = await searchGamesByCompany(token, studio);
    studioGames.forEach((g) => allGames.set(g.id, g));
    if (studioGames.length > 0) {
      console.log(`  ✅ ${studio}: ${studioGames.length} games`);
    }
    await sleep(300);
  }
  console.log(`📦 Korean studio games: ${allGames.size}\n`);

  // 2. Fetch popular games in Korea by name
  console.log("🔍 Fetching Korea-popular games by name...");
  const popularGames = await searchGamesByName(token, koreanPopularGames);
  popularGames.forEach((g) => allGames.set(g.id, g));
  console.log(`📦 After popular games: ${allGames.size}\n`);

  // 3. Fetch additional top-rated games to fill up to 500
  const remaining = Math.max(0, 500 - allGames.size);
  if (remaining > 0) {
    console.log(`📥 Fetching ${remaining} more top-rated games...`);
    const topGames = await fetchIGDB(
      token,
      "games",
      `fields name,summary,rating,total_rating,total_rating_count,
              genres.name,platforms.name,
              involved_companies.company.name,involved_companies.developer,
              cover.image_id,first_release_date,
              themes.name,game_modes.name;
      where total_rating_count > 50 & total_rating > 70 & cover != null & summary != null & first_release_date > 1388534400;
      sort total_rating desc;
      limit ${remaining + 100};`
    );
    topGames.forEach((g) => allGames.set(g.id, g));
  }

  const games = Array.from(allGames.values());
  console.log(`\n📦 Total unique games: ${games.length}\n`);

  // Transform to our Game format
  const transformedGames = games
    .map((game) => ({
      igdbId: game.id,
      title: game.name,
      titleKo: koreanTitles[game.name] || game.name,
      genre: mapGenres(game.genres),
      platform: mapPlatforms(game.platforms),
      releaseYear: getReleaseYear(game),
      developer: getDeveloper(game.involved_companies),
      description: game.summary?.slice(0, 150) + (game.summary?.length > 150 ? "..." : "") || "",
      rating: getRating(game),
      reviewCount: game.total_rating_count || 0,
      imageUrl: getCoverUrl(game),
      tags: getTags(game),
      hasKoreanTitle: !!koreanTitles[game.name],
    }))
    // Sort: Korean-titled games first, then by rating
    .sort((a, b) => {
      if (a.hasKoreanTitle && !b.hasKoreanTitle) return -1;
      if (!a.hasKoreanTitle && b.hasKoreanTitle) return 1;
      return b.rating - a.rating;
    })
    .slice(0, 500)
    .map((game, index) => ({
      id: index + 1,
      igdbId: game.igdbId,
      title: game.title,
      titleKo: game.titleKo,
      genre: game.genre,
      platform: game.platform,
      releaseYear: game.releaseYear,
      developer: game.developer,
      description: game.description,
      rating: game.rating,
      reviewCount: game.reviewCount,
      imageUrl: game.imageUrl,
      tags: game.tags,
    }));

  // Print preview
  const withKoTitle = transformedGames.filter((g) => g.titleKo !== g.title).length;
  console.log(`🇰🇷 한국어 제목 있는 게임: ${withKoTitle}개`);
  console.log(`🌍 영문 제목만 있는 게임: ${transformedGames.length - withKoTitle}개\n`);

  transformedGames.slice(0, 10).forEach((g) => {
    console.log(`  🎮 ${g.titleKo} (${g.title}) - ${g.developer} [${g.releaseYear}]`);
    console.log(`     장르: ${g.genre.join(", ")} | 평점: ${g.rating}/5`);
    console.log();
  });
  console.log(`  ... and ${transformedGames.length - 10} more games\n`);

  // Generate TypeScript file
  const tsContent = `// Auto-generated from IGDB API - ${new Date().toISOString().split("T")[0]}
// Do not edit manually. Run: node scripts/seed-igdb.mjs

export interface Game {
  id: number;
  igdbId?: number;
  title: string;
  titleKo: string;
  genre: string[];
  platform: string[];
  releaseYear: number;
  developer: string;
  description: string;
  rating: number;
  reviewCount: number;
  imageUrl: string;
  tags: string[];
}

export interface UserReview {
  id: number;
  gameId: number;
  userId: number;
  userName: string;
  userAvatar: string;
  rating: number;
  content: string;
  date: string;
  likes: number;
  playtime: string;
  dnaMatch?: number;
}

export interface UserProfile {
  id: number;
  name: string;
  avatar: string;
  level: number;
  gamesPlayed: number;
  reviewCount: number;
  dnaType: string;
  dnaDescription: string;
  topGenres: { name: string; percent: number }[];
  topTags: string[];
  recentGames: number[];
  matchScore?: number;
}

export const games: Game[] = ${JSON.stringify(transformedGames, null, 2)};

export const reviews: UserReview[] = [
  {
    id: 1, gameId: 1, userId: 1, userName: "다크소울매니아",
    userAvatar: "DS", rating: 5,
    content: "프롬소프트웨어의 집대성. 오픈월드와 소울라이크의 완벽한 조화. 200시간을 투자했는데도 아직 발견할 것이 남아있다.",
    date: "2025-12-15", likes: 234, playtime: "200시간+", dnaMatch: 95
  },
  {
    id: 2, gameId: 1, userId: 2, userName: "캐주얼게이머",
    userAvatar: "CG", rating: 3,
    content: "분위기와 세계관은 최고지만 난이도가 너무 높아서 중반에 포기했습니다. 난이도 선택지가 있었으면...",
    date: "2025-11-20", likes: 89, playtime: "45시간"
  },
  {
    id: 3, gameId: 2, userId: 3, userName: "TRPG마스터",
    userAvatar: "TM", rating: 5,
    content: "D&D의 재미를 비디오 게임으로 완벽하게 구현. 대화 선택지 하나하나가 의미 있고, 동료 캐릭터들의 깊이가 놀랍다.",
    date: "2025-10-08", likes: 312, playtime: "150시간+"
  },
  {
    id: 4, gameId: 3, userId: 4, userName: "닌텐도러버",
    userAvatar: "NL", rating: 5,
    content: "울트라핸드 하나로 게임의 가능성이 무한대로 확장됐다. 물리 엔진 활용의 창의성이 경이롭다.",
    date: "2025-09-12", likes: 567, playtime: "300시간+"
  },
  {
    id: 5, gameId: 4, userId: 5, userName: "힐링게이머",
    userAvatar: "HG", rating: 5,
    content: "지친 일상에 최고의 힐링. 농장 가꾸고 마을 사람들과 교류하는 게 이렇게 행복할 줄이야.",
    date: "2025-08-30", likes: 445, playtime: "500시간+"
  },
  {
    id: 6, gameId: 5, userId: 6, userName: "JRPG전도사",
    userAvatar: "JP", rating: 5,
    content: "스타일, 음악, 스토리, 전투 시스템 모두 완벽. JRPG의 새로운 기준을 세운 작품.",
    date: "2025-07-22", likes: 389, playtime: "120시간+"
  },
  {
    id: 7, gameId: 6, userId: 1, userName: "다크소울매니아",
    userAvatar: "DS", rating: 4,
    content: "전작의 장점을 그대로 가져오면서 시스템이 더 깊어졌다. 액션 게임 팬이라면 무조건 추천.",
    date: "2025-11-05", likes: 156, playtime: "80시간"
  },
  {
    id: 8, gameId: 7, userId: 7, userName: "SF덕후",
    userAvatar: "SF", rating: 4,
    content: "팬텀 리버티 DLC까지 하면 완전한 명작. 나이트 시티의 분위기는 여전히 최고.",
    date: "2025-06-18", likes: 201, playtime: "180시간+"
  }
];

export const userProfiles: UserProfile[] = [
  {
    id: 1, name: "다크소울매니아", avatar: "DS", level: 42,
    gamesPlayed: 156, reviewCount: 89,
    dnaType: "도전자 (Challenger)",
    dnaDescription: "높은 난이도와 성취감을 즐기는 하드코어 게이머. 보스전과 전투 시스템에 매력을 느끼며, 반복 플레이를 즐깁니다.",
    topGenres: [{ name: "액션", percent: 45 }, { name: "RPG", percent: 30 }, { name: "로그라이크", percent: 15 }],
    topTags: ["하드코어", "보스전", "탐험", "반복플레이"],
    recentGames: [1, 4, 8, 12]
  },
  {
    id: 2, name: "스토리텔러", avatar: "ST", level: 38,
    gamesPlayed: 132, reviewCount: 76,
    dnaType: "이야기꾼 (Storyteller)",
    dnaDescription: "깊이 있는 서사와 캐릭터에 몰입하는 플레이어. 선택지의 무게와 내러티브 경험을 중시합니다.",
    topGenres: [{ name: "RPG", percent: 50 }, { name: "어드벤처", percent: 25 }, { name: "시뮬레이션", percent: 15 }],
    topTags: ["스토리", "선택지", "캐릭터", "몰입"],
    recentGames: [2, 9, 11, 7],
    matchScore: 87
  },
  {
    id: 3, name: "탐험가정신", avatar: "EX", level: 35,
    gamesPlayed: 98, reviewCount: 45,
    dnaType: "탐험가 (Explorer)",
    dnaDescription: "새로운 세계를 발견하는 데서 즐거움을 느끼는 플레이어. 오픈월드와 숨겨진 콘텐츠 탐색에 몰두합니다.",
    topGenres: [{ name: "오픈월드", percent: 40 }, { name: "어드벤처", percent: 30 }, { name: "인디", percent: 20 }],
    topTags: ["탐험", "오픈월드", "비주얼", "분위기"],
    recentGames: [3, 1, 8, 6],
    matchScore: 72
  },
  {
    id: 4, name: "소셜플레이어", avatar: "SP", level: 29,
    gamesPlayed: 87, reviewCount: 34,
    dnaType: "사교가 (Social)",
    dnaDescription: "친구와 함께하는 게임을 좋아하는 소셜 게이머. 협동 플레이와 커뮤니티 활동을 중시합니다.",
    topGenres: [{ name: "협동", percent: 35 }, { name: "액션", percent: 30 }, { name: "시뮬레이션", percent: 20 }],
    topTags: ["협동", "멀티플레이", "커뮤니티", "파티"],
    recentGames: [10, 6, 1, 4],
    matchScore: 65
  },
  {
    id: 5, name: "힐링게이머", avatar: "HG", level: 25,
    gamesPlayed: 64, reviewCount: 28,
    dnaType: "치유사 (Healer)",
    dnaDescription: "평화롭고 편안한 게임 경험을 추구하는 플레이어. 힐링과 크래프팅, 일상 시뮬레이션을 선호합니다.",
    topGenres: [{ name: "시뮬레이션", percent: 45 }, { name: "인디", percent: 30 }, { name: "퍼즐", percent: 15 }],
    topTags: ["힐링", "농장", "크래프팅", "아기자기"],
    recentGames: [6, 3, 12, 9],
    matchScore: 43
  }
];

export const dnaTypes = [
  { type: "도전자", icon: "Sword", color: "#EF4444", description: "높은 난이도를 즐기는 하드코어 게이머" },
  { type: "이야기꾼", icon: "BookOpen", color: "#8B5CF6", description: "깊이 있는 서사를 추구하는 스토리 러버" },
  { type: "탐험가", icon: "Compass", color: "#10B981", description: "새로운 세계를 발견하는 모험가" },
  { type: "사교가", icon: "Users", color: "#F59E0B", description: "함께하는 즐거움을 아는 소셜 게이머" },
  { type: "치유사", icon: "Heart", color: "#EC4899", description: "평화로운 게임 경험을 선호하는 힐러" },
  { type: "전략가", icon: "Brain", color: "#3B82F6", description: "깊은 사고와 계획을 즐기는 전략가" },
];
`;

  const outputPath = path.join(__dirname, "..", "src", "data", "games.ts");
  fs.writeFileSync(outputPath, tsContent, "utf-8");
  console.log(`✅ Generated ${outputPath}`);
  console.log(`📊 Total games: ${transformedGames.length}`);
  console.log("\n🎉 Done! Restart your dev server to see the changes.");
}

main().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});

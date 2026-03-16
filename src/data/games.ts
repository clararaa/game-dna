// Auto-generated from IGDB API - 2026-03-13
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

export const games: Game[] = [
  {
    "id": 1,
    "igdbId": 119133,
    "title": "Elden Ring",
    "titleKo": "엘든 링",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2022,
    "developer": "FromSoftware",
    "description": "Elden Ring is an action RPG developed by FromSoftware and published by Bandai Namco Entertainment, released in February 2022. Directed by Hidetaka Miy...",
    "rating": 4.8,
    "reviewCount": 2029,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4jni.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 2,
    "igdbId": 7346,
    "title": "The Legend of Zelda: Breath of the Wild",
    "titleKo": "젤다의 전설: 브레스 오브 더 와일드",
    "genre": [
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Wii U",
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Nintendo EPD Production Group No. 3",
    "description": "The Legend of Zelda: Breath of the Wild is the first 3D open-world game in the Zelda series. Link can travel anywhere and be equipped with weapons and...",
    "rating": 4.8,
    "reviewCount": 2810,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3p2d.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "샌드박스",
      "오픈월드"
    ]
  },
  {
    "id": 3,
    "igdbId": 114283,
    "title": "Persona 5 Royal",
    "titleKo": "페르소나 5 로얄",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Atlus",
    "description": "An enhanced version of Persona 5 with some new characters and a third semester added to the game. Released Internationally in 2020.",
    "rating": 4.7,
    "reviewCount": 645,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobaqh.jpg",
    "tags": [
      "판타지",
      "코미디",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 4,
    "igdbId": 119388,
    "title": "The Legend of Zelda: Tears of the Kingdom",
    "titleKo": "젤다의 전설: 티어스 오브 더 킹덤",
    "genre": [
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "Nintendo EPD Production Group No. 3",
    "description": "An epic adventure across the land and skies of Hyrule awaits in The Legend of Zelda: Tears of the Kingdom for Nintendo Switch. The adventure is yours ...",
    "rating": 4.7,
    "reviewCount": 809,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5vmg.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "샌드박스",
      "오픈월드"
    ]
  },
  {
    "id": 5,
    "igdbId": 19560,
    "title": "God of War",
    "titleKo": "갓 오브 워",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC"
    ],
    "releaseYear": 2018,
    "developer": "SIE Santa Monica Studio",
    "description": "God of War is the sequel to God of War III as well as a continuation of the canon God of War chronology. Unlike previous installments, this game focus...",
    "rating": 4.7,
    "reviewCount": 3319,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobkt6.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "싱글플레이"
    ]
  },
  {
    "id": 6,
    "igdbId": 25076,
    "title": "Red Dead Redemption 2",
    "titleKo": "레드 데드 리뎀션 2",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2018,
    "developer": "Rockstar Games",
    "description": "Red Dead Redemption 2 is the epic tale of outlaw Arthur Morgan and the infamous Van der Linde gang, on the run across America at the dawn of the moder...",
    "rating": 4.7,
    "reviewCount": 3472,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1q1f.jpg",
    "tags": [
      "액션",
      "오픈월드",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 7,
    "igdbId": 14593,
    "title": "Hollow Knight",
    "titleKo": "할로우 나이트",
    "genre": [
      "플랫포머",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Linux",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Mac",
      "Wii U",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Team Cherry",
    "description": "A 2D metroidvania with an emphasis on close combat and exploration in which the player enters the once-prosperous now-bleak insect kingdom of Hallowne...",
    "rating": 4.6,
    "reviewCount": 2061,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobfzp.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 8,
    "igdbId": 7334,
    "title": "Bloodborne",
    "titleKo": "블러드본",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2015,
    "developer": "FromSoftware",
    "description": "An action RPG in which the player embodies a Hunter who, after being transfused with the mysterious blood local to the city of Yharnam, sets off into ...",
    "rating": 4.6,
    "reviewCount": 1769,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob99l.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 9,
    "igdbId": 26758,
    "title": "Super Mario Odyssey",
    "titleKo": "슈퍼 마리오 오디세이",
    "genre": [
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Nintendo EPD Production Group No. 8",
    "description": "Explore incredible places far from the Mushroom Kingdom as you join Mario and his new ally Cappy on a massive, globe-trotting 3D adventure. Use amazin...",
    "rating": 4.6,
    "reviewCount": 1779,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1mxf.jpg",
    "tags": [
      "액션",
      "판타지",
      "샌드박스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 10,
    "igdbId": 112875,
    "title": "God of War Ragnarök",
    "titleKo": "갓 오브 워 라그나로크",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "PS5"
    ],
    "releaseYear": 2022,
    "developer": "SIE Santa Monica Studio",
    "description": "God of War: Ragnarök is the ninth installment in the God of War series and the sequel to 2018's God of War. Continuing with the Norse mythology theme,...",
    "rating": 4.6,
    "reviewCount": 992,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coba3d.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 11,
    "igdbId": 26192,
    "title": "The Last of Us Part II",
    "titleKo": "더 라스트 오브 어스 파트 2",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PS5"
    ],
    "releaseYear": 2020,
    "developer": "Naughty Dog",
    "description": "The Last of Us Part II is an action-adventure game set five years after the events of The Last of Us. The player traverses post-apocalyptic environmen...",
    "rating": 4.6,
    "reviewCount": 1623,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5ziw.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 12,
    "igdbId": 132181,
    "title": "Resident Evil 4",
    "titleKo": "바이오하자드 4",
    "genre": [
      "슈팅",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "Mobile",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2023,
    "developer": "Capcom Development Division 1",
    "description": "Resident Evil 4 is a remake of the 2005 original Resident Evil 4 reimagined for 2023 to bring state-of-the-art survival horror. Resident Evil 4 preser...",
    "rating": 4.6,
    "reviewCount": 585,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6bo0.jpg",
    "tags": [
      "액션",
      "공포",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 13,
    "igdbId": 228525,
    "title": "Hades II",
    "titleKo": "하데스 2",
    "genre": [
      "RPG",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Nintendo Switch 2",
      "PC",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2025,
    "developer": "Supergiant Games",
    "description": "Battle beyond the Underworld using dark sorcery to take on the Titan of Time in this bewitching sequel to the award-winning rogue-like dungeon crawler...",
    "rating": 4.6,
    "reviewCount": 116,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaknx.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 14,
    "igdbId": 113112,
    "title": "Hades",
    "titleKo": "하데스",
    "genre": [
      "RPG",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "Mobile",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Supergiant Games",
    "description": "A rogue-lite hack and slash dungeon crawler in which Zagreus, son of Hades the Greek god of the dead, attempts to escape his home and his oppressive f...",
    "rating": 4.6,
    "reviewCount": 1607,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9kr.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 15,
    "igdbId": 303811,
    "title": "Astro Bot",
    "titleKo": "아스트로 봇",
    "genre": [
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Team Asobi",
    "description": "Buckle up for some epic PlayStation camaraderie, join forces with your favourite PlayStation icons and show the universe that small is mighty in this ...",
    "rating": 4.6,
    "reviewCount": 143,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coba3k.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 16,
    "igdbId": 12517,
    "title": "Undertale",
    "titleKo": "언더테일",
    "genre": [
      "퍼즐",
      "RPG",
      "턴제전략",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "PlayStation Vita",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2015,
    "developer": "tobyfox",
    "description": "A small child falls into the Underground, where monsters have long been banished by humans and are hunting every human that they find. The player cont...",
    "rating": 4.6,
    "reviewCount": 1831,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob1t2.jpg",
    "tags": [
      "판타지",
      "공포",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 17,
    "igdbId": 1942,
    "title": "The Witcher 3: Wild Hunt",
    "titleKo": "더 위쳐 3: 와일드 헌트",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2015,
    "developer": "CD Projekt RED",
    "description": "The Witcher 3: Wild Hunt is an open-world action role-playing game developed by CD Projekt Red.\n\nSet in a dark fantasy world, the game follows Geralt ...",
    "rating": 4.6,
    "reviewCount": 5166,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaarl.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 18,
    "igdbId": 131760,
    "title": "Library of Ruina",
    "titleKo": "라이브러리 오브 루이나",
    "genre": [
      "RPG",
      "시뮬레이션",
      "전략",
      "턴제전략",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "Project Moon",
    "description": "\"May you find your book in this place.\" Combat between the guests and the librarians breaks out as if it were on a stage. Defeated guests turn into bo...",
    "rating": 4.5,
    "reviewCount": 13,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8z9s.jpg",
    "tags": [
      "액션",
      "공포",
      "싱글플레이"
    ]
  },
  {
    "id": 19,
    "igdbId": 194106,
    "title": "Limbus Company",
    "titleKo": "림버스 컴퍼니",
    "genre": [
      "RPG",
      "전략",
      "어드벤처",
      "비주얼노벨"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Project Moon",
    "description": "Limbus Company is a darkly stylish turn-based strategy RPG from Project Moon, set in the same universe as Lobotomy Corporation and Library of Ruina. A...",
    "rating": 4.5,
    "reviewCount": 22,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co630b.jpg",
    "tags": [
      "SF",
      "공포",
      "논픽션",
      "싱글플레이"
    ]
  },
  {
    "id": 20,
    "igdbId": 76882,
    "title": "Sekiro: Shadows Die Twice",
    "titleKo": "세키로: 섀도우 다이 트와이스",
    "genre": [
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2019,
    "developer": "FromSoftware",
    "description": "Carve your own clever path to vengeance as you come face-to-face with larger than life foes in FromSoftware's dark and twisted adventure set in feudal...",
    "rating": 4.5,
    "reviewCount": 1280,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2a23.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 21,
    "igdbId": 75235,
    "title": "Ghost of Tsushima",
    "titleKo": "고스트 오브 쓰시마",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2020,
    "developer": "Sucker Punch Productions",
    "description": "Uncover the hidden wonders of Tsushima in this open-world action adventure. Forge a new path and wage an unconventional war for the freedom of Tsushim...",
    "rating": 4.5,
    "reviewCount": 986,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2crj.jpg",
    "tags": [
      "액션",
      "역사",
      "스텔스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 22,
    "igdbId": 135243,
    "title": "It Takes Two",
    "titleKo": "잇 테이크 투",
    "genre": [
      "플랫포머",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "Hazelight Studios",
    "description": "Embark on the craziest journey of your life in It Takes Two, a genre-bending platform adventure created purely for co-op. Invite a friend to join for ...",
    "rating": 4.5,
    "reviewCount": 992,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob22v.jpg",
    "tags": [
      "액션",
      "멀티플레이",
      "협동",
      "스플릿스크린"
    ]
  },
  {
    "id": 23,
    "igdbId": 26226,
    "title": "Celeste",
    "titleKo": "셀레스트",
    "genre": [
      "플랫포머",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Google Stadia",
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Extremely OK Games",
    "description": "Help Madeline survive her inner demons on her journey to the top of Celeste Mountain, in this super-tight platformer from the creators of TowerFall. B...",
    "rating": 4.5,
    "reviewCount": 1387,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9dh.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 24,
    "igdbId": 26602,
    "title": "Metaphor: ReFantazio",
    "titleKo": "메타포: 리판타지오",
    "genre": [
      "RPG",
      "턴제전략",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Studio Zero",
    "description": "From the creative minds of the Persona series – Metaphor: ReFantazio marks ATLUS’ first ever, full-scale fantasy RPG, brought to you by director Katsu...",
    "rating": 4.5,
    "reviewCount": 86,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8d9t.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 25,
    "igdbId": 1985,
    "title": "Metal Gear Solid V: The Phantom Pain",
    "titleKo": "메탈 기어 솔리드 5",
    "genre": [
      "슈팅",
      "전술",
      "어드벤처"
    ],
    "platform": [
      "PS3",
      "PS4",
      "PC",
      "Xbox 360",
      "Xbox One"
    ],
    "releaseYear": 2015,
    "developer": "Kojima Productions",
    "description": "Metal Gear Solid V: The Phantom Pain is the sequel to Metal Gear Solid V: Ground Zeroes and a prequel to the original Metal Gear. The game has a compl...",
    "rating": 4.5,
    "reviewCount": 1140,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1v85.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "스텔스",
      "오픈월드"
    ]
  },
  {
    "id": 26,
    "igdbId": 26472,
    "title": "Disco Elysium",
    "titleKo": "디스코 엘리시움",
    "genre": [
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 2019,
    "developer": "ZA/UM",
    "description": "Disco Elysium is a role-playing game developed and published by ZA/UM. It is set in the fictional city of Revachol, where players assume the role of a...",
    "rating": 4.5,
    "reviewCount": 1084,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1sfj.jpg",
    "tags": [
      "스릴러",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 27,
    "igdbId": 7342,
    "title": "Inside",
    "titleKo": "인사이드",
    "genre": [
      "플랫포머",
      "퍼즐",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "PC",
      "Mobile",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2016,
    "developer": "Playdead",
    "description": "An atmospheric 2D side-scroller in which, hunted and alone, a boy finds himself drawn into the center of a dark project and struggles to preserve his ...",
    "rating": 4.5,
    "reviewCount": 1615,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2fca.jpg",
    "tags": [
      "액션",
      "SF",
      "공포",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 28,
    "igdbId": 203722,
    "title": "Dave the Diver",
    "titleKo": "데이브 더 다이버",
    "genre": [
      "RPG",
      "시뮬레이션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "MINTROCKET",
    "description": "Dave the Diver is an action-adventure and management simulation game developed by Mintrocket. In the game, players control Dave, who spends his days d...",
    "rating": 4.4,
    "reviewCount": 168,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaav7.jpg",
    "tags": [
      "액션",
      "경영",
      "싱글플레이"
    ]
  },
  {
    "id": 29,
    "igdbId": 31551,
    "title": "Final Fantasy XVI",
    "titleKo": "파이널 판타지 16",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2023,
    "developer": "Square Enix Creative Business Unit III",
    "description": "A single-player action RPG set in a high-fantasy world where warring nations and powerful summoned Eikons shape political intrigue and personal vengea...",
    "rating": 4.4,
    "reviewCount": 194,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobd9i.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 30,
    "igdbId": 36926,
    "title": "Monster Hunter: World",
    "titleKo": "몬스터 헌터: 월드",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2018,
    "developer": "Capcom",
    "description": "Welcome to a new world! Take on the role of a hunter and slay ferocious monsters in a living, breathing ecosystem where you can use the landscape and ...",
    "rating": 4.4,
    "reviewCount": 573,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rst.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 31,
    "igdbId": 11169,
    "title": "Final Fantasy VII Remake",
    "titleKo": "파이널 판타지 7 리메이크",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5"
    ],
    "releaseYear": 2020,
    "developer": "Square Enix Creative Business Unit I",
    "description": "A modern reimagining of one of the most iconic games of all time, Final Fantasy VII Remake harnesses the very latest technology to recreate and expand...",
    "rating": 4.4,
    "reviewCount": 483,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobcwt.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 32,
    "igdbId": 17000,
    "title": "Stardew Valley",
    "titleKo": "스타듀 밸리",
    "genre": [
      "RPG",
      "시뮬레이션",
      "전략",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "Nintendo Switch 2",
      "Mobile",
      "PC",
      "Mac",
      "Wii U",
      "PlayStation Vita",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2016,
    "developer": "ConcernedApe",
    "description": "Stardew Valley is an open-ended country-life RPG! You’ve inherited your grandfather’s old farm plot in Stardew Valley. Armed with hand-me-down tools a...",
    "rating": 4.4,
    "reviewCount": 1700,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa93h.jpg",
    "tags": [
      "판타지",
      "경영",
      "샌드박스",
      "로맨스",
      "싱글플레이"
    ]
  },
  {
    "id": 33,
    "igdbId": 11208,
    "title": "NieR: Automata",
    "titleKo": "니어: 오토마타",
    "genre": [
      "RPG",
      "액션"
    ],
    "platform": [
      "PS4",
      "PC"
    ],
    "releaseYear": 2017,
    "developer": "PlatinumGames",
    "description": "NieR: Automata tells the story of androids 2B, 9S and A2 and their battle to reclaim the machine-driven dystopia overrun by powerful machines.",
    "rating": 4.4,
    "reviewCount": 1481,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5pcj.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 34,
    "igdbId": 112874,
    "title": "Horizon Forbidden West",
    "titleKo": "호라이즌 포비든 웨스트",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "PS5"
    ],
    "releaseYear": 2022,
    "developer": "Guerrilla Games",
    "description": "Horizon Forbidden West continues Aloy’s story as she moves west to a far-future America to brave a majestic, but dangerous frontier where she’ll face ...",
    "rating": 4.4,
    "reviewCount": 353,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gvu.jpg",
    "tags": [
      "액션",
      "SF",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 35,
    "igdbId": 11156,
    "title": "Horizon Zero Dawn",
    "titleKo": "호라이즌 제로 던",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC"
    ],
    "releaseYear": 2017,
    "developer": "Guerrilla Games",
    "description": "Welcome to a vibrant world rich with the beauty of nature – but inhabited by awe-inspiring, highly advanced machines. As a young machine hunter named ...",
    "rating": 4.4,
    "reviewCount": 2326,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2una.jpg",
    "tags": [
      "액션",
      "SF",
      "스텔스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 36,
    "igdbId": 549,
    "title": "God of War",
    "titleKo": "갓 오브 워",
    "genre": [
      "퍼즐",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PlayStation 2"
    ],
    "releaseYear": 2005,
    "developer": "SCE Santa Monica Studio",
    "description": "God of War is an action-adventure hack-and-slash video game developed by Santa Monica Studio and published by Sony Computer Entertainment (SCE). Initi...",
    "rating": 4.4,
    "reviewCount": 1030,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3ddc.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "싱글플레이"
    ]
  },
  {
    "id": 37,
    "igdbId": 145191,
    "title": "Resident Evil 4",
    "titleKo": "바이오하자드 4",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PlayStation 2"
    ],
    "releaseYear": 2005,
    "developer": "Capcom Production Studio 4",
    "description": "Despite earlier rumors of a downgraded port due to the PlayStation 2's hardware limitations, this port of Resident Evil 4 have been generally favorabl...",
    "rating": 4.4,
    "reviewCount": 178,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2wki.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 38,
    "igdbId": 125642,
    "title": "Path of Exile 2",
    "titleKo": "패스 오브 엑자일 2",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2024,
    "developer": "Grinding Gear Games",
    "description": "Path of Exile 2 is a next generation Action RPG created by Grinding Gear Games. Set years after the original Path of Exile, you will return to the dar...",
    "rating": 4.4,
    "reviewCount": 178,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8ae0.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 39,
    "igdbId": 136879,
    "title": "Black Myth: Wukong",
    "titleKo": "흑신화: 오공",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Game Science",
    "description": "Black Myth: Wukong is an action RPG rooted in Chinese mythology. The story is based on Journey to the West, one of the Four Great Classical Novels of ...",
    "rating": 4.4,
    "reviewCount": 203,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8h3y.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 40,
    "igdbId": 40477,
    "title": "Slay the Spire",
    "titleKo": "슬레이 더 스파이어",
    "genre": [
      "RPG",
      "전략",
      "턴제전략",
      "어드벤처",
      "인디",
      "카드/보드게임"
    ],
    "platform": [
      "PS4",
      "Linux",
      "Mobile",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Mega Crit Games",
    "description": "We fused card games and roguelikes together to make the best single player deckbuilder we could. Craft a unique deck, encounter bizarre creatures, dis...",
    "rating": 4.4,
    "reviewCount": 499,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1iyf.jpg",
    "tags": [
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 41,
    "igdbId": 191692,
    "title": "Street Fighter 6",
    "titleKo": "스트리트 파이터 6",
    "genre": [
      "격투",
      "아케이드"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5"
    ],
    "releaseYear": 2023,
    "developer": "Capcom",
    "description": "The evolution of fighting games starts with our traditional Fighting Ground, and then we're turning the genre on its head with World Tour and Battle H...",
    "rating": 4.4,
    "reviewCount": 114,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9wxo.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 42,
    "igdbId": 104967,
    "title": "Valheim",
    "titleKo": "발하임",
    "genre": [
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "Linux",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2021,
    "developer": "Iron Gate Studios",
    "description": "Valheim is a brutal exploration and survival game for 1-10 players set in a procedurally-generated world inspired by Norse mythology. Craft powerful w...",
    "rating": 4.4,
    "reviewCount": 267,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob24q.jpg",
    "tags": [
      "액션",
      "판타지",
      "서바이벌",
      "샌드박스",
      "오픈월드"
    ]
  },
  {
    "id": 43,
    "igdbId": 140839,
    "title": "Mass Effect Legendary Edition",
    "titleKo": "매스 이펙트 레전더리 에디션",
    "genre": [
      "슈팅",
      "RPG",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2021,
    "developer": "BioWare",
    "description": "One person is all that stands between humanity and the greatest threat it’s ever faced. Relive the legend of Commander Shepard in the highly acclaimed...",
    "rating": 4.4,
    "reviewCount": 301,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2k5h.jpg",
    "tags": [
      "액션",
      "SF",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 44,
    "igdbId": 37001,
    "title": "Ori and the Will of the Wisps",
    "titleKo": "오리와 도깨비불의 의지",
    "genre": [
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Moon Studios",
    "description": "The little spirit Ori is no stranger to peril, but when a fateful flight puts the owlet Ku in harm’s way, it will take more than bravery to bring a fa...",
    "rating": 4.4,
    "reviewCount": 552,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2e1l.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 45,
    "igdbId": 117199,
    "title": "Goddess of Victory: Nikke",
    "titleKo": "승리의 여신: 니케",
    "genre": [
      "슈팅",
      "RPG"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2022,
    "developer": "SHIFT UP",
    "description": "Goddess of Victory: Nikke is an immersive sci-fi RPG shooter game, where you recruit and command various maidens to form a beautiful anime girl squad ...",
    "rating": 4.3,
    "reviewCount": 50,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4z90.jpg",
    "tags": [
      "SF",
      "전쟁",
      "로맨스",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 46,
    "igdbId": 6451,
    "title": "ArcheAge",
    "titleKo": "아키에이지",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2013,
    "developer": "Mail.Ru",
    "description": "ArcheAge is a free to play MMORPG that players can make their own way starting from Haranya/Nuia to the lost shores of Auroria. Players can experience...",
    "rating": 4.3,
    "reviewCount": 50,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5w7l.jpg",
    "tags": [
      "판타지",
      "샌드박스",
      "오픈월드",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 47,
    "igdbId": 8173,
    "title": "Overwatch",
    "titleKo": "오버워치",
    "genre": [
      "슈팅",
      "전략"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2016,
    "developer": "Blizzard Entertainment",
    "description": "Join the fight for the future in the world of Overwatch and choose your hero from a diverse cast of soldiers, scientists, adventurers, and oddities. B...",
    "rating": 4.3,
    "reviewCount": 1173,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rcb.jpg",
    "tags": [
      "액션",
      "SF",
      "코미디",
      "멀티플레이"
    ]
  },
  {
    "id": 48,
    "igdbId": 11133,
    "title": "Dark Souls III",
    "titleKo": "다크 소울 3",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2016,
    "developer": "FromSoftware",
    "description": "Dark Souls III is an action role-playing game developed by FromSoftware and published by Bandai Namco Entertainment. Released in March 2016, it is the...",
    "rating": 4.3,
    "reviewCount": 1847,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9ed.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 49,
    "igdbId": 109462,
    "title": "Animal Crossing: New Horizons",
    "titleKo": "모여봐요 동물의 숲",
    "genre": [
      "시뮬레이션"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Nintendo EPD Production Group No. 5",
    "description": "Escape to a deserted island and create your own paradise as you explore, create, and customize in Animal Crossing: New Horizons. Your island getaway h...",
    "rating": 4.3,
    "reviewCount": 484,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3wls.jpg",
    "tags": [
      "샌드박스",
      "키즈",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 50,
    "igdbId": 55163,
    "title": "Resident Evil Village",
    "titleKo": "바이오하자드 빌리지",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "Mobile",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "Capcom Development Division 1",
    "description": "Resident Evil Village is a first-person survival horror game and the sequel to Resident Evil 7: Biohazard. The game maintains elements from previous R...",
    "rating": 4.3,
    "reviewCount": 513,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coab9q.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 51,
    "igdbId": 19564,
    "title": "Death Stranding",
    "titleKo": "데스 스트랜딩",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC"
    ],
    "releaseYear": 2019,
    "developer": "Kojima Productions",
    "description": "Death Stranding is an action game set in a post-apocalyptic United States.\n\nPlayers control Sam Porter Bridges, a courier tasked with reconnecting iso...",
    "rating": 4.3,
    "reviewCount": 848,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobksf.jpg",
    "tags": [
      "액션",
      "SF",
      "서바이벌",
      "스텔스",
      "오픈월드"
    ]
  },
  {
    "id": 52,
    "igdbId": 204350,
    "title": "The Last of Us Part I",
    "titleKo": "더 라스트 오브 어스 파트 1",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2022,
    "developer": "Naughty Dog",
    "description": "Experience the emotional storytelling and unforgettable characters of Joel and Ellie in The Last of Us, winner of over 200 Game of the Year awards and...",
    "rating": 4.3,
    "reviewCount": 750,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa1gq.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 53,
    "igdbId": 20065,
    "title": "Resident Evil 4",
    "titleKo": "바이오하자드 4",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PS3",
      "PS4",
      "Xbox 360",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2011,
    "developer": "Capcom Production Studio 4",
    "description": "Resident Evil 4 is directly based off the Wii port, having all the new features that the Wii added. Some of the key features of this version are stunn...",
    "rating": 4.3,
    "reviewCount": 203,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co20ci.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 54,
    "igdbId": 123,
    "title": "World of Warcraft",
    "titleKo": "월드 오브 워크래프트",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 2004,
    "developer": "Blizzard Entertainment",
    "description": "World of Warcraft is a massively multiplayer online roleplaying game (MMORPG) set in the Warcraft universe. Players assume the roles of Warcraft heroe...",
    "rating": 4.3,
    "reviewCount": 865,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2l7z.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "전쟁",
      "멀티플레이"
    ]
  },
  {
    "id": 55,
    "igdbId": 80529,
    "title": "Hades",
    "titleKo": "하데스",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 1995,
    "developer": "Ablex",
    "description": "A South Korean-made first person shooter (potentially the first ever from that country).",
    "rating": 4.3,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4rs3.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 56,
    "igdbId": 134584,
    "title": "Returnal",
    "titleKo": "리터널",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2021,
    "developer": "Housemarque",
    "description": "Returnal is a 2021 roguelike third-person shooter video game developed by Housemarque and published by Sony Interactive Entertainment.\n\nIt follows Sel...",
    "rating": 4.3,
    "reviewCount": 192,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3wc1.jpg",
    "tags": [
      "액션",
      "SF",
      "공포",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 57,
    "igdbId": 11737,
    "title": "Outer Wilds",
    "titleKo": "아우터 와일즈",
    "genre": [
      "퍼즐",
      "시뮬레이션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Mobius Digital",
    "description": "Outer Wilds is a critically-acclaimed and award-winning open world mystery about a solar system trapped in an endless time loop. The newest member of ...",
    "rating": 4.3,
    "reviewCount": 792,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co65ac.jpg",
    "tags": [
      "액션",
      "SF",
      "오픈월드",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 58,
    "igdbId": 7046,
    "title": "Factorio",
    "titleKo": "팩토리오",
    "genre": [
      "시뮬레이션",
      "전략",
      "인디"
    ],
    "platform": [
      "Linux",
      "Nintendo Switch 2",
      "PC",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Wube Software",
    "description": "You will be mining resources, researching technologies, building infrastructure, automating production and fighting enemies. Use your imagination to d...",
    "rating": 4.3,
    "reviewCount": 288,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1tfy.jpg",
    "tags": [
      "SF",
      "서바이벌",
      "샌드박스",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 59,
    "igdbId": 139391,
    "title": "Blue Archive",
    "titleKo": "블루 아카이브",
    "genre": [
      "RPG",
      "시뮬레이션",
      "전략",
      "어드벤처",
      "비주얼노벨"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2021,
    "developer": "Nexon Games",
    "description": "Blue Archive is a new RPG developed by Nexon Games, a subsidiary of Nexon Korea, and published and operated by Yostar(Japan), Nexon Korea(Global). In ...",
    "rating": 4.2,
    "reviewCount": 32,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaat2.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 60,
    "igdbId": 117170,
    "title": "Stellar Blade",
    "titleKo": "스텔라 블레이드",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "SHIFT UP",
    "description": "Eve and her comrades land on the surface to reclaim the extinct Earth and cross paths with a survivor named Adam. Eve is then led by Adam to the last ...",
    "rating": 4.2,
    "reviewCount": 112,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9s0t.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 61,
    "igdbId": 148241,
    "title": "Lies of P",
    "titleKo": "라이즈 오브 피",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2023,
    "developer": "Round8 Studio",
    "description": "Lies of P is an action role-playing game set in a dark, Belle Époque-inspired city overrun by deadly puppets. Players control Pinocchio, reimagined as...",
    "rating": 4.2,
    "reviewCount": 307,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6lxr.jpg",
    "tags": [
      "액션",
      "공포",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 62,
    "igdbId": 138950,
    "title": "Monster Hunter Rise",
    "titleKo": "몬스터 헌터 라이즈",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "Capcom Development Division 2",
    "description": "Rise to the challenge and join the hunt! In Monster Hunter Rise, the latest installment in the award-winning and top-selling Monster Hunter series, yo...",
    "rating": 4.2,
    "reviewCount": 131,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3uzk.jpg",
    "tags": [
      "액션",
      "판타지",
      "서바이벌",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 63,
    "igdbId": 386,
    "title": "Final Fantasy XIV Online",
    "titleKo": "파이널 판타지 14",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Xbox Series",
      "PS3",
      "PS4",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2013,
    "developer": "Square Enix Product Development Division 3",
    "description": "Take part in an epic and ever-changing Final Fantasy as you adventure and explore with friends from around the world. Final Fantasy XIV Online is the ...",
    "rating": 4.2,
    "reviewCount": 239,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobl04.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 64,
    "igdbId": 125165,
    "title": "Diablo IV",
    "titleKo": "디아블로 4",
    "genre": [
      "RPG",
      "액션"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2023,
    "developer": "Blizzard Entertainment",
    "description": "Endless demons to slaughter. Deep customization through Talents, Skill Points, Runes, and Legendary loot. Randomized dungeons contained in a dynamic o...",
    "rating": 4.2,
    "reviewCount": 351,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co69sm.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 65,
    "igdbId": 974,
    "title": "Resident Evil 4",
    "titleKo": "바이오하자드 4",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "Nintendo GameCube"
    ],
    "releaseYear": 2005,
    "developer": "Capcom Production Studio 4",
    "description": "Resident Evil 4 is the sixth installment in the Resident Evil series and is often noted for its departure from the fixed camera angles of earlier titl...",
    "rating": 4.2,
    "reviewCount": 1615,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2wk8.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 66,
    "igdbId": 2963,
    "title": "Dota 2",
    "titleKo": "도타 2",
    "genre": [
      "전략",
      "MOBA"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mac"
    ],
    "releaseYear": 2013,
    "developer": "Valve",
    "description": "Dota 2 is a multiplayer online battle arena video game and the stand-alone sequel to the Defense of the Ancients (DotA) mod. With regular updates that...",
    "rating": 4.2,
    "reviewCount": 738,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobfk4.jpg",
    "tags": [
      "액션",
      "판타지",
      "전쟁",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 67,
    "igdbId": 90558,
    "title": "Satisfactory",
    "titleKo": "새티스팩토리",
    "genre": [
      "시뮬레이션",
      "전략",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Coffee Stain Studios",
    "description": "Satisfactory is an FPS open-world factory building sim. You play as an engineer on an alien planet tasked to complete ‘Project Assembly’ - a massive m...",
    "rating": 4.2,
    "reviewCount": 197,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8tfy.jpg",
    "tags": [
      "SF",
      "샌드박스",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 68,
    "igdbId": 9254,
    "title": "Subnautica",
    "titleKo": "서브노티카",
    "genre": [
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Mobile",
      "PC",
      "SteamVR",
      "PS5",
      "Mac",
      "Oculus Rift",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Unknown Worlds",
    "description": "Descend into the depths of an alien underwater world filled with wonder and peril. Craft equipment, pilot submarines and out-smart wildlife to explore...",
    "rating": 4.2,
    "reviewCount": 564,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa938.jpg",
    "tags": [
      "SF",
      "서바이벌",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 69,
    "igdbId": 228542,
    "title": "Armored Core VI: Fires of Rubicon",
    "titleKo": "아머드 코어 6",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2023,
    "developer": "FromSoftware",
    "description": "By combining FromSoftware’s longstanding expertise in mech games and their signature robust gameplay, Armored Core VI: Fires of Rubicon will be a new ...",
    "rating": 4.2,
    "reviewCount": 108,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coan1v.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 70,
    "igdbId": 123395,
    "title": "Arknights",
    "titleKo": "명일방주",
    "genre": [
      "실시간전략",
      "RPG",
      "시뮬레이션",
      "전략",
      "전술",
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Studio Montagne",
    "description": "Take on the role of a key member of Rhodes Island, a pharmaceutical company that fights both a deadly infection and the unrest it leaves in its wake. ...",
    "rating": 4.2,
    "reviewCount": 53,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4uni.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 71,
    "igdbId": 114795,
    "title": "Apex Legends",
    "titleKo": "에이펙스 레전드",
    "genre": [
      "슈팅",
      "전술"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Respawn Entertainment",
    "description": "Conquer with character in Apex Legends, a free-to-play Hero shooter where legendary characters with powerful abilities team up to battle for fame & fo...",
    "rating": 4.1,
    "reviewCount": 642,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa93z.jpg",
    "tags": [
      "액션",
      "SF",
      "멀티플레이",
      "협동",
      "배틀로얄"
    ]
  },
  {
    "id": 72,
    "igdbId": 119277,
    "title": "Genshin Impact",
    "titleKo": "원신",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Mobile",
      "PC",
      "PS5"
    ],
    "releaseYear": 2020,
    "developer": "HoYoverse",
    "description": "Genshin Impact is an open-world action RPG, where you embark on a journey across Teyvat to find your lost sibling and seek answers from The Seven, the...",
    "rating": 4.1,
    "reviewCount": 611,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa9dy.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 73,
    "igdbId": 135400,
    "title": "Minecraft",
    "titleKo": "마인크래프트",
    "genre": [
      "시뮬레이션",
      "어드벤처",
      "아케이드"
    ],
    "platform": [
      "Amazon Fire TV",
      "Xbox Series",
      "PS4",
      "Linux",
      "Gear VR",
      "Windows Phone",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2016,
    "developer": "Mojang Studios",
    "description": "Minecraft focuses on allowing the player to explore, interact with, and modify a dynamically-generated map made of one-cubic-meter-sized blocks. In ad...",
    "rating": 4.1,
    "reviewCount": 478,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8fu7.jpg",
    "tags": [
      "액션",
      "판타지",
      "서바이벌",
      "샌드박스",
      "키즈"
    ]
  },
  {
    "id": 74,
    "igdbId": 178282,
    "title": "Honkai: Star Rail",
    "titleKo": "붕괴: 스타레일",
    "genre": [
      "RPG",
      "턴제전략",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC",
      "PS5"
    ],
    "releaseYear": 2023,
    "developer": "HoYoverse",
    "description": "Honkai: Star Rail is an all-new strategy-RPG title in the Honkai series that takes players on a cosmic adventure across the stars. Hop aboard the Astr...",
    "rating": 4.1,
    "reviewCount": 171,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobivp.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 75,
    "igdbId": 120176,
    "title": "Teamfight Tactics",
    "titleKo": "전략적 팀 전투",
    "genre": [
      "전략",
      "턴제전략",
      "전술",
      "카드/보드게임"
    ],
    "platform": [
      "Mobile",
      "PC",
      "Mac"
    ],
    "releaseYear": 2019,
    "developer": "Riot Games",
    "description": "Teamfight Tactics is a round-based strategy game that pits you against seven opponents in a free-for-all race to build a powerful team that fights on ...",
    "rating": 4.1,
    "reviewCount": 125,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8jux.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 76,
    "igdbId": 217590,
    "title": "Tekken 8",
    "titleKo": "철권 8",
    "genre": [
      "격투"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Bandai Namco Studios",
    "description": "Tekken 8 is the eighth canon release and tenth overall entry in the Tekken series. The game's story features 32 former and new characters, each with t...",
    "rating": 4.1,
    "reviewCount": 117,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7lbb.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "스플릿스크린"
    ]
  },
  {
    "id": 77,
    "igdbId": 1879,
    "title": "Terraria",
    "titleKo": "테라리아",
    "genre": [
      "플랫포머",
      "RPG",
      "시뮬레이션",
      "전략",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Google Stadia",
      "PS3",
      "PS4",
      "Linux",
      "3DS",
      "Windows Phone",
      "Mobile",
      "PC",
      "Mac",
      "Wii U",
      "PlayStation Vita",
      "Xbox 360",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2011,
    "developer": "Re-Logic",
    "description": "Dig, Fight, Explore, Build: The very world is at your fingertips as you fight for survival, fortune, and glory. Will you delve deep into cavernous exp...",
    "rating": 4.1,
    "reviewCount": 991,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaamg.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "공포",
      "서바이벌"
    ]
  },
  {
    "id": 78,
    "igdbId": 66463,
    "title": "Sudden Attack",
    "titleKo": "서든어택",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2004,
    "developer": "Nexon Games",
    "description": "Sudden Attack is a fast paced game with speed and user battlefield And that seems to provide tension. In addition, the ease of operation and user-frie...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2hvp.jpg",
    "tags": [
      "액션",
      "전쟁",
      "멀티플레이"
    ]
  },
  {
    "id": 79,
    "igdbId": 127649,
    "title": "V4",
    "titleKo": "V4",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2019,
    "developer": "Nexon Games",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2p00.jpg",
    "tags": [
      "판타지",
      "오픈월드",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 80,
    "igdbId": 165362,
    "title": "Lineage W",
    "titleKo": "리니지W",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile",
      "PC",
      "PS5",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "NCSOFT",
    "description": "Lineage W is the fifth major installment of the Lineage series that uses all elements from the Lineage game and shares it with some elements from the ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3zdy.jpg",
    "tags": [
      "판타지",
      "오픈월드"
    ]
  },
  {
    "id": 81,
    "igdbId": 130806,
    "title": "DokeV",
    "titleKo": "도케비",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2024,
    "developer": "Pearl Abyss",
    "description": "DokeV is a creature-collecting open world action-adventure filled with intriguing stories and set in a unique, vibrant world. Befriend the adorable Do...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co56d8.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드"
    ]
  },
  {
    "id": 82,
    "igdbId": 388008,
    "title": "Lineage",
    "titleKo": "리니지",
    "genre": [],
    "platform": [
      "Web browser"
    ],
    "releaseYear": 2026,
    "developer": "Unknown",
    "description": "A minimalist game of precision. How far can you go?",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobep8.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 83,
    "igdbId": 75854,
    "title": "Lineage",
    "titleKo": "리니지",
    "genre": [],
    "platform": [],
    "releaseYear": 2024,
    "developer": "Unknown",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobph7.jpg",
    "tags": []
  },
  {
    "id": 84,
    "igdbId": 267638,
    "title": "CrossFire",
    "titleKo": "크로스파이어",
    "genre": [],
    "platform": [
      "Family Computer"
    ],
    "releaseYear": 1990,
    "developer": "Unknown",
    "description": "Despite sharing a name with the American release of Super Airwolf and sharing a publisher, CrossFire is a very different game; whereas the Genesis gam...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co741s.jpg",
    "tags": []
  },
  {
    "id": 85,
    "igdbId": 138120,
    "title": "CrossFire",
    "titleKo": "크로스파이어",
    "genre": [],
    "platform": [
      "Sega Mega Drive/Genesis"
    ],
    "releaseYear": 1991,
    "developer": "Tec Toy",
    "description": "Multi-part vertical shooter that sees the player run 'n' gun on the ground and taking to the skies in a helicopter.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5l1h.jpg",
    "tags": []
  },
  {
    "id": 86,
    "igdbId": 38689,
    "title": "Seven Knights",
    "titleKo": "세븐나이츠",
    "genre": [
      "RPG",
      "전략",
      "턴제전략"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2015,
    "developer": "Unknown",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2r9x.jpg",
    "tags": []
  },
  {
    "id": 87,
    "igdbId": 62633,
    "title": "Cyphers",
    "titleKo": "사이퍼즈",
    "genre": [
      "RPG",
      "MOBA"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2011,
    "developer": "Neople",
    "description": "Cyphers is a Korean, third-person MOBA style Action Game where two teams try to take down a series of barricades and towers to destroy the enemy's mai...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6qlp.jpg",
    "tags": [
      "액션",
      "멀티플레이"
    ]
  },
  {
    "id": 88,
    "igdbId": 115692,
    "title": "Elsword",
    "titleKo": "엘소드",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2019,
    "developer": "Unknown",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co462i.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 89,
    "igdbId": 115,
    "title": "League of Legends",
    "titleKo": "리그 오브 레전드",
    "genre": [
      "RPG",
      "전략",
      "MOBA"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 2009,
    "developer": "Riot Games",
    "description": "League of Legends is a fast-paced, competitive online game that blends the speed and intensity of an RTS with RPG elements. Two teams of powerful cham...",
    "rating": 4,
    "reviewCount": 962,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobpn7.jpg",
    "tags": [
      "액션",
      "판타지",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 90,
    "igdbId": 1877,
    "title": "Cyberpunk 2077",
    "titleKo": "사이버펑크 2077",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "CD Projekt RED",
    "description": "Cyberpunk 2077 is an open-world action-adventure game set in Night City, a sprawling metropolis driven by power, glamour, and body modification. Playe...",
    "rating": 4,
    "reviewCount": 1474,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaih8.jpg",
    "tags": [
      "액션",
      "SF",
      "샌드박스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 91,
    "igdbId": 353925,
    "title": "Among Us",
    "titleKo": "어몽 어스",
    "genre": [
      "아케이드"
    ],
    "platform": [
      "Game Boy"
    ],
    "releaseYear": 2021,
    "developer": "ElectricMadness",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa8pi.jpg",
    "tags": [
      "SF",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 92,
    "igdbId": 1911,
    "title": "Path of Exile",
    "titleKo": "패스 오브 엑자일",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "PS5",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2013,
    "developer": "Grinding Gear Games",
    "description": "You are an Exile, struggling to survive on the dark continent of Wraeclast, as you fight to earn power that will allow you to exact your revenge again...",
    "rating": 4,
    "reviewCount": 481,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1n6w.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 93,
    "igdbId": 230236,
    "title": "Among Us",
    "titleKo": "어몽 어스",
    "genre": [
      "퍼즐"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2010,
    "developer": "Unknown",
    "description": "A multiplayer game of fungal cannibalism that combines elements of Reversi and Tetris. Drag and drop pieces to grow your fungus. Surround, dismember, ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5ygq.jpg",
    "tags": [
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 94,
    "igdbId": 365702,
    "title": "Hollow Knight",
    "titleKo": "할로우 나이트",
    "genre": [
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "PlayStation Vita"
    ],
    "releaseYear": 2023,
    "developer": "Unknown",
    "description": "Unofficial port of the hit game Hollow Knight for PlayStation Vita.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaes9.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 95,
    "igdbId": 343673,
    "title": "Street Fighter 6",
    "titleKo": "스트리트 파이터 6",
    "genre": [
      "격투",
      "아케이드"
    ],
    "platform": [
      "Nintendo Switch 2"
    ],
    "releaseYear": 2025,
    "developer": "Capcom",
    "description": "The Switch 2 version of Street Fighter 6 runs with enhanced visuals and stable performance, offering both online and local multiplayer options. It als...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaw08.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 96,
    "igdbId": 239392,
    "title": "Mortal Kombat 1",
    "titleKo": "모탈 컴뱃 1",
    "genre": [
      "격투",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5",
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "NetherRealm Studios",
    "description": "A new era has begun. It's In Our Blood. Discover a reborn Mortal Kombat Universe created by Fire God Liu Kang. Mortal Kombat 1 ushers in a new era of ...",
    "rating": 4,
    "reviewCount": 95,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9b8f.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 97,
    "igdbId": 272491,
    "title": "Mortal Kombat 1",
    "titleKo": "모탈 컴뱃 1",
    "genre": [
      "격투"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "NetherRealm Studios",
    "description": "It’s In Our Blood! Discover a reborn Mortal Kombat Universe created by the Fire God Liu Kang. Mortal Kombat 1 ushers in a new era of the iconic franch...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9b8g.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 98,
    "igdbId": 2971,
    "title": "Lineage II",
    "titleKo": "리니지 2",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2003,
    "developer": "NCSOFT",
    "description": "Lineage II. The legend that started it all. MMORPG with a huge open world and a variety of social features. Become a powerful warrior, play a new clas...",
    "rating": 3.9,
    "reviewCount": 78,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1nhg.jpg",
    "tags": [
      "판타지",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 99,
    "igdbId": 30002,
    "title": "Lobotomy Corporation",
    "titleKo": "로보토미 코퍼레이션",
    "genre": [
      "시뮬레이션",
      "인디"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2018,
    "developer": "Project Moon",
    "description": "Monster Management Rogue-Lite Simulation game inspired by the monsters from game and movies such as SCP Foundation, Cabin in the woods and Warehouse 1...",
    "rating": 3.9,
    "reviewCount": 22,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co26qi.jpg",
    "tags": [
      "SF",
      "공포",
      "싱글플레이"
    ]
  },
  {
    "id": 100,
    "igdbId": 55076,
    "title": "Closers",
    "titleKo": "클로저스",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PS4",
      "PC"
    ],
    "releaseYear": 2014,
    "developer": "Naddic Games",
    "description": "Closers is an episodic anime action RPG bursting with spectacular battles and steeped in an epic storyline. Choose your Closer, gather your friends or...",
    "rating": 3.9,
    "reviewCount": 9,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1n2q.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "협동",
      "MMO"
    ]
  },
  {
    "id": 101,
    "igdbId": 26128,
    "title": "Lost Ark",
    "titleKo": "로스트아크",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2018,
    "developer": "Tripod Studio",
    "description": "Embark on an odyssey for the Lost Ark in a vast, vibrant world: explore new lands, seek out lost treasures, and test yourself in thrilling action comb...",
    "rating": 3.9,
    "reviewCount": 122,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4w4j.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 102,
    "igdbId": 26606,
    "title": "Dungeon Fighter Online",
    "titleKo": "던전앤파이터",
    "genre": [
      "RPG",
      "액션",
      "어드벤처",
      "아케이드"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2005,
    "developer": "Neople",
    "description": "Dungeon Fighter Online is a free-to-play multiplayer hack-and-slash RPG with a side-scrolling arcade style. There are currently 11 unique character cl...",
    "rating": 3.9,
    "reviewCount": 14,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3wer.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 103,
    "igdbId": 25657,
    "title": "Destiny 2",
    "titleKo": "데스티니 2",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "Bungie",
    "description": "Dive into the world of Destiny 2 to explore the mysteries of the solar system and experience responsive first-person shooter combat. Unlock powerful e...",
    "rating": 3.9,
    "reviewCount": 631,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa8q3.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "오픈월드",
      "전쟁"
    ]
  },
  {
    "id": 104,
    "igdbId": 318,
    "title": "Ragnarok Online",
    "titleKo": "라그나로크 온라인",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2002,
    "developer": "Gravity",
    "description": "Ragnarok Online is a Korean MMORPG inspired by the manhwa Ragnarok by Lee Myung-jin. While rooted in Norse Mythology, the game also draws from influen...",
    "rating": 3.8,
    "reviewCount": 65,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co28mg.jpg",
    "tags": [
      "액션",
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 105,
    "igdbId": 125174,
    "title": "Overwatch",
    "titleKo": "오버워치",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "Blizzard Entertainment",
    "description": "Overwatch is a free-to-play, team-based action game set in the optimistic future, where every match is the ultimate 5v5 battlefield brawl. Play as a t...",
    "rating": 3.8,
    "reviewCount": 396,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobium.jpg",
    "tags": [
      "액션",
      "SF",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 106,
    "igdbId": 1905,
    "title": "Fortnite",
    "titleKo": "포트나이트",
    "genre": [
      "슈팅",
      "RPG",
      "시뮬레이션",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Epic Games",
    "description": "Fortnite is a free-to-play online game where you and your friends fight to be the last one standing in Battle Royale, join forces to make your own Cre...",
    "rating": 3.8,
    "reviewCount": 958,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaxt6.jpg",
    "tags": [
      "액션",
      "서바이벌",
      "샌드박스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 107,
    "igdbId": 117883,
    "title": "God of War",
    "titleKo": "갓 오브 워",
    "genre": [
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS3",
      "PlayStation Vita"
    ],
    "releaseYear": 2009,
    "developer": "Bluepoint Games",
    "description": "A remaster of God of War, an action-adventure hack-and-slash video game developed by Santa Monica Studio and published by Sony Computer Entertainment ...",
    "rating": 3.8,
    "reviewCount": 88,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3ddb.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "싱글플레이"
    ]
  },
  {
    "id": 108,
    "igdbId": 212089,
    "title": "Lethal Company",
    "titleKo": "리썰 컴퍼니",
    "genre": [
      "인디"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Zeekerss",
    "description": "A co-op horror roguelite about an abandoned industrial moon.",
    "rating": 3.8,
    "reviewCount": 188,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5ive.jpg",
    "tags": [
      "액션",
      "SF",
      "공포",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 109,
    "igdbId": 111469,
    "title": "Among Us",
    "titleKo": "어몽 어스",
    "genre": [
      "전략",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Mobile",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Innersloth",
    "description": "Play with 4-15 player online or via local WiFi as you attempt to prepare your spaceship for departure, but beware as one or more random players among ...",
    "rating": 3.8,
    "reviewCount": 548,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6kqt.jpg",
    "tags": [
      "액션",
      "서바이벌",
      "스텔스",
      "파티",
      "싱글플레이"
    ]
  },
  {
    "id": 110,
    "igdbId": 119313,
    "title": "Fall Guys",
    "titleKo": "폴 가이즈",
    "genre": [
      "플랫포머",
      "레이싱",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Mobile",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Mediatonic",
    "description": "Fall Guys flings hordes of contestants together online in a mad dash through round after round of escalating chaos until one victor remains! Battle bi...",
    "rating": 3.8,
    "reviewCount": 550,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa7cs.jpg",
    "tags": [
      "액션",
      "코미디",
      "파티",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 111,
    "igdbId": 563,
    "title": "Aion",
    "titleKo": "아이온",
    "genre": [
      "RPG",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2008,
    "developer": "NCSOFT",
    "description": "A massively multiplayer online role-playing game released by NCSOFT. The game combines PvP and PvE in a fantasy game environment.",
    "rating": 3.7,
    "reviewCount": 53,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1sig.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "MMO"
    ]
  },
  {
    "id": 112,
    "igdbId": 117294,
    "title": "Throne and Liberty",
    "titleKo": "쓰론 앤 리버티",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2023,
    "developer": "NCSOFT",
    "description": "Throne and Liberty is a free-to-play MMORPG that takes place in the vast open world of Solisium. Explore a land full of depth and opportunity, scale e...",
    "rating": 3.7,
    "reviewCount": 66,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coajo3.jpg",
    "tags": [
      "액션",
      "판타지",
      "멀티플레이",
      "협동",
      "MMO"
    ]
  },
  {
    "id": 113,
    "igdbId": 27789,
    "title": "PUBG: Battlegrounds",
    "titleKo": "배틀그라운드",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "Google Stadia",
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "PUBG Corp",
    "description": "PUBG: Battlegrounds is a battle royale shooter that pits 100 players against each other in a struggle for survival. Gather supplies and outwit your op...",
    "rating": 3.7,
    "reviewCount": 603,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaam4.jpg",
    "tags": [
      "액션",
      "전쟁",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 114,
    "igdbId": 126459,
    "title": "Valorant",
    "titleKo": "발로란트",
    "genre": [
      "슈팅",
      "전술"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2020,
    "developer": "Riot Games",
    "description": "Valorant is a character-based 5v5 tactical shooter set on the global stage. Outwit, outplay, and outshine your competition with tactical abilities, pr...",
    "rating": 3.7,
    "reviewCount": 482,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobqao.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "멀티플레이"
    ]
  },
  {
    "id": 115,
    "igdbId": 205780,
    "title": "FIFA 23",
    "titleKo": "피파 23",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Google Stadia",
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2022,
    "developer": "EA Vancouver",
    "description": "FIFA 23 brings The World’s Game to the pitch, with HyperMotion2 Technology that delivers even more gameplay realism, men’s and women’s FIFA World Cup ...",
    "rating": 3.7,
    "reviewCount": 97,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4zw5.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 116,
    "igdbId": 142737,
    "title": "Cookie Run: Kingdom",
    "titleKo": "쿠키런: 킹덤",
    "genre": [
      "퍼즐",
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2021,
    "developer": "Studio Kingdom",
    "description": "Team up with GingerBrave and Cookie friends, some new and some familiar. Together, in this sweet fantasy adventure RPG, uncover the story of the Kingd...",
    "rating": 3.6,
    "reviewCount": 16,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7913.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 117,
    "igdbId": 151665,
    "title": "Palworld",
    "titleKo": "팰월드",
    "genre": [
      "슈팅",
      "RPG",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2024,
    "developer": "PocketPair",
    "description": "Palworld is a multiplayer, open-world survival crafting game where you can befriend and collect mysterious creatures called \"Pal\" in a vast world! Mak...",
    "rating": 3.6,
    "reviewCount": 239,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7n02.jpg",
    "tags": [
      "액션",
      "서바이벌",
      "샌드박스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 118,
    "igdbId": 21492,
    "title": "Mabinogi",
    "titleKo": "마비노기",
    "genre": [
      "RPG",
      "시뮬레이션",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2004,
    "developer": "devCAT",
    "description": "Embark on amazing adventures, build lasting friendships or even find romance in this unique social game, where a welcoming community with thousands of...",
    "rating": 3.5,
    "reviewCount": 11,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1tcv.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "파티",
      "싱글플레이"
    ]
  },
  {
    "id": 119,
    "igdbId": 6292,
    "title": "Black Desert",
    "titleKo": "검은사막",
    "genre": [
      "RPG",
      "전략",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2014,
    "developer": "Pearl Abyss",
    "description": "Black Desert is a game that tests the limitations of MMORPG\nby implementing remastered graphics and audio. Enjoy exciting combat and siege,\nexploratio...",
    "rating": 3.5,
    "reviewCount": 194,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coay9v.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "샌드박스",
      "오픈월드"
    ]
  },
  {
    "id": 120,
    "igdbId": 279051,
    "title": "Inzoi",
    "titleKo": "인조이",
    "genre": [
      "시뮬레이션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2025,
    "developer": "Krafton",
    "description": "Inzoi is a life simulation game where players become gods within the game, allowing them to change everything as they wish and experience endless new ...",
    "rating": 3.5,
    "reviewCount": 26,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8pfe.jpg",
    "tags": [
      "샌드박스",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 121,
    "igdbId": 125626,
    "title": "KartRider: Drift",
    "titleKo": "카트라이더: 드리프트",
    "genre": [
      "레이싱",
      "스포츠"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Mobile",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2023,
    "developer": "Nitro Studio",
    "description": "KartRider: Drift is the only free-to-play, cross-platform kart racer where arcade thrills and the fastest drift fueled competition meet deep player-cr...",
    "rating": 3.5,
    "reviewCount": 23,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaa52.jpg",
    "tags": [
      "액션",
      "멀티플레이"
    ]
  },
  {
    "id": 122,
    "igdbId": 231090,
    "title": "Fortnite",
    "titleKo": "포트나이트",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2018,
    "developer": "Tencent Games",
    "description": "Fortnite China was a Chinese exclusive version of Fortnite, published by Tencent Games, that was available between January 10, 2018 and November 15th ...",
    "rating": 3.5,
    "reviewCount": 28,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5ztm.jpg",
    "tags": [
      "액션",
      "멀티플레이"
    ]
  },
  {
    "id": 123,
    "igdbId": 200551,
    "title": "Zenless Zone Zero",
    "titleKo": "젠레스 존 제로",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "Mobile",
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "miHoYo",
    "description": "Zenless Zone Zero is an all-new 3D action game from HoYoverse, here to provide a thrilling combat experience. Build a squad of up to three and begin y...",
    "rating": 3.5,
    "reviewCount": 146,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co90je.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 124,
    "igdbId": 242408,
    "title": "Counter-Strike 2",
    "titleKo": "카운터 스트라이크 2",
    "genre": [
      "슈팅",
      "전술"
    ],
    "platform": [
      "Linux",
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Valve",
    "description": "For over two decades, Counter-Strike has offered an elite competitive experience, one shaped by millions of players from across the globe. And now the...",
    "rating": 3.5,
    "reviewCount": 313,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaczd.jpg",
    "tags": [
      "액션",
      "전쟁",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 125,
    "igdbId": 240456,
    "title": "FIFA 23",
    "titleKo": "피파 23",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "PS4",
      "Xbox One"
    ],
    "releaseYear": 2022,
    "developer": "EA Vancouver",
    "description": "Port of FIFA 23 for PlayStation 4 and Xbox One. This version doesn't have some of the new technologies employed in the next generation version.",
    "rating": 3.5,
    "reviewCount": 5,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co68bz.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 126,
    "igdbId": 202956,
    "title": "Wuthering Waves",
    "titleKo": "명조: 워더링 웨이브즈",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2024,
    "developer": "Kuro Games",
    "description": "Wuthering Waves is a story-rich open-world action RPG. You wake from your slumber as Rover, joined by a vibrant cast of Resonators on a journey to rec...",
    "rating": 3.5,
    "reviewCount": 243,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob4qg.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 127,
    "igdbId": 16741,
    "title": "Blade & Soul",
    "titleKo": "블레이드 앤 소울",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2012,
    "developer": "Team Bloodlust",
    "description": "Blade & Soul is a MMORPG currently in development by NCsoft's Team Bloodlust development team. The characters in this oriental style game are designed...",
    "rating": 3.3,
    "reviewCount": 42,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3wny.jpg",
    "tags": [
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 128,
    "igdbId": 7887,
    "title": "Vindictus",
    "titleKo": "마비노기 영웅전",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2010,
    "developer": "Nexon Co. Ltd.",
    "description": "Vindictus is an action MMORPG and a prequel to the popular MMORPG Mabinogi and is known as Mabinogi Heroes in Asia. Vindictus takes place in the same ...",
    "rating": 3.3,
    "reviewCount": 19,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1tcu.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 129,
    "igdbId": 256092,
    "title": "EA Sports FC 24",
    "titleKo": "EA 스포츠 FC 24",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "EA Romania",
    "description": "EA SPORTS FC 24 is the ultimate football simulation game that lets you play as your favourite stars and teams in the most authentic and immersive way ...",
    "rating": 3.2,
    "reviewCount": 137,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6qqa.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 130,
    "igdbId": 9804,
    "title": "MapleStory",
    "titleKo": "메이플스토리",
    "genre": [
      "플랫포머",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2003,
    "developer": "Wizet",
    "description": "Welcome to MapleStory, the original side-scrolling MMORPG where epic adventure, action and good friends await you. With hundreds of hours of gameplay,...",
    "rating": 3.1,
    "reviewCount": 52,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaas1.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 131,
    "igdbId": 19133,
    "title": "Elsword",
    "titleKo": "엘소드",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2010,
    "developer": "KOG studios",
    "description": "Elsword is a Free to Play, 2.5D action MMORPG developed by the South Korean company KOG Studios. It features real-time action gameplay and includes bo...",
    "rating": 3.1,
    "reviewCount": 42,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coauwy.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 132,
    "igdbId": 255788,
    "title": "NBA 2K24",
    "titleKo": "NBA 2K24",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "Visual Concepts",
    "description": "Grab your squad and experience the past, present, and future of hoops culture in NBA 2K24. Enjoy pure, authentic action and limitless personalized MyP...",
    "rating": 3,
    "reviewCount": 26,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8m0s.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 133,
    "igdbId": 14391,
    "title": "Tree of Savior",
    "titleKo": "트리 오브 세이비어",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2016,
    "developer": "imcGames",
    "description": "Tree of Savior is a Korean MMORPG game.",
    "rating": 2.6,
    "reviewCount": 18,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2rqt.jpg",
    "tags": [
      "오픈월드",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 134,
    "igdbId": 208476,
    "title": "The First Descendant",
    "titleKo": "퍼스트 디센던트",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2024,
    "developer": "Nexon Games",
    "description": "Launched in July 2024, The First Descendant is a next-generation third-person co-op action RPG looter shooter featuring high-quality graphics develope...",
    "rating": 2.2,
    "reviewCount": 103,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobfqh.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 135,
    "igdbId": 14729,
    "title": "Final Fantasy XIV Online",
    "titleKo": "파이널 판타지 14",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PS3",
      "PC"
    ],
    "releaseYear": 2010,
    "developer": "Square Enix Product Development Division 3",
    "description": "Starting development in 2005 under the codename \"Rapture\", FINAL FANTASY XIV ONLINE was announced in 2009 for Windows and the PlayStation 3.\n\nIt ran o...",
    "rating": 2.1,
    "reviewCount": 34,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob1vd.jpg",
    "tags": [
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 136,
    "igdbId": 22439,
    "title": "The Witcher 3: Wild Hunt - Game of the Year Edition",
    "titleKo": "The Witcher 3: Wild Hunt - Game of the Year Edition",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2016,
    "developer": "CD Projekt RED",
    "description": "The Witcher 3: Wild Hunt – Game of the Year Edition is a complete version of the game released in August 2016 for PC, PlayStation 4, and Xbox One. It ...",
    "rating": 4.9,
    "reviewCount": 565,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1wz4.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 137,
    "igdbId": 42931,
    "title": "Bloodborne: Game of the Year Edition",
    "titleKo": "Bloodborne: Game of the Year Edition",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2015,
    "developer": "FromSoftware",
    "description": "With new story details, learn the tale of hunters who once made Yharnam their hunting grounds, meet new NPCs, and discover another side of the history...",
    "rating": 4.9,
    "reviewCount": 107,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4vui.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 138,
    "igdbId": 318395,
    "title": "Animal Company",
    "titleKo": "Animal Company",
    "genre": [
      "어드벤처"
    ],
    "platform": [
      "Meta Quest 2",
      "SteamVR"
    ],
    "releaseYear": 2024,
    "developer": "Wooster Games",
    "description": "Enter the chaotic and fun world of Animal Company, where survival meets pure chaos in this multiplayer VR adventure. Whether you’re exploring eerie en...",
    "rating": 4.8,
    "reviewCount": 74,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coauu2.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 139,
    "igdbId": 6036,
    "title": "The Last of Us Remastered",
    "titleKo": "The Last of Us Remastered",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2014,
    "developer": "Naughty Dog",
    "description": "The Last of Us Remastered is an updated release of the PS3 game The Last of Us. It is identical to the PS3 version but runs at a 1080p resolution and ...",
    "rating": 4.8,
    "reviewCount": 1665,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5zks.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 140,
    "igdbId": 119171,
    "title": "Baldur's Gate III",
    "titleKo": "Baldur's Gate III",
    "genre": [
      "RPG",
      "전략",
      "턴제전략"
    ],
    "platform": [
      "Google Stadia",
      "Xbox Series",
      "Linux",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2023,
    "developer": "Larian Studios",
    "description": "An ancient evil has returned to Baldur's Gate, intent on devouring it from the inside out. The fate of Faerun lies in your hands. Alone, you may resis...",
    "rating": 4.8,
    "reviewCount": 1365,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co670h.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 141,
    "igdbId": 13166,
    "title": "The Witcher 3: Wild Hunt - Blood and Wine",
    "titleKo": "The Witcher 3: Wild Hunt - Blood and Wine",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2016,
    "developer": "CD Projekt RED",
    "description": "Blood and Wine is the second major expansion to The Witcher 3: Wild Hunt.\n\nThe players will accompany Geralt of Rivia to the region of Toussaint, one ...",
    "rating": 4.7,
    "reviewCount": 471,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2lgo.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 142,
    "igdbId": 228530,
    "title": "Death Stranding 2: On the Beach",
    "titleKo": "Death Stranding 2: On the Beach",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Kojima Productions",
    "description": "Embark on an inspiring mission of human connection beyond the UCA. Sam — with companions by his side — sets out on a new journey to save humanity from...",
    "rating": 4.7,
    "reviewCount": 64,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9ipx.jpg",
    "tags": [
      "액션",
      "SF",
      "공포",
      "스텔스",
      "오픈월드"
    ]
  },
  {
    "id": 143,
    "igdbId": 164664,
    "title": "Sekiro: Shadows Die Twice - Game of the Year Edition",
    "titleKo": "Sekiro: Shadows Die Twice - Game of the Year Edition",
    "genre": [
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "FromSoftware",
    "description": "Sekiro: Shadows Die Twice received a free update following it's Game of the Year win, which included a handful of changes, outside of it's name change...",
    "rating": 4.7,
    "reviewCount": 51,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co67k9.jpg",
    "tags": [
      "액션",
      "판타지",
      "스텔스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 144,
    "igdbId": 109241,
    "title": "The Binding of Isaac: Repentance",
    "titleKo": "The Binding of Isaac: Repentance",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처",
      "인디",
      "아케이드"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2021,
    "developer": "Edmund McMillen",
    "description": "The Binding of Isaac: Repentance is the ultimate edition of the genre-defining roguelike, with so many additions and improvements that it feels like a...",
    "rating": 4.7,
    "reviewCount": 76,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5dfa.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 145,
    "igdbId": 98077,
    "title": "Grand Theft Auto V: Premium Online Edition",
    "titleKo": "Grand Theft Auto V: Premium Online Edition",
    "genre": [
      "슈팅",
      "레이싱",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2018,
    "developer": "Rockstar Games",
    "description": "The Grand Theft Auto V: Premium Online Edition includes the complete Grand Theft Auto V story experience, free access to the ever-evolving Grand Theft...",
    "rating": 4.7,
    "reviewCount": 54,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1twh.jpg",
    "tags": [
      "액션",
      "코미디",
      "샌드박스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 146,
    "igdbId": 9927,
    "title": "Persona 5",
    "titleKo": "Persona 5",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS3",
      "PS4"
    ],
    "releaseYear": 2016,
    "developer": "Atlus",
    "description": "Persona 5, a turn-based JRPG with visual novel elements, follows a high school student with a criminal record for a crime he didn't commit. Soon he me...",
    "rating": 4.7,
    "reviewCount": 1065,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r76.jpg",
    "tags": [
      "판타지",
      "코미디",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 147,
    "igdbId": 10039,
    "title": "Superfighters Deluxe",
    "titleKo": "Superfighters Deluxe",
    "genre": [
      "격투",
      "슈팅",
      "플랫포머",
      "인디"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2018,
    "developer": "MythoLogic Interactive",
    "description": "Superfighters Deluxe is a multiplayer 2D action game where little flat-headed men fight to the death in small and highly destructible arenas. Survivin...",
    "rating": 4.7,
    "reviewCount": 84,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r61.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "협동",
      "스플릿스크린"
    ]
  },
  {
    "id": 148,
    "igdbId": 19121,
    "title": "Guacamelee!: Gold Edition",
    "titleKo": "Guacamelee!: Gold Edition",
    "genre": [
      "플랫포머",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mac"
    ],
    "releaseYear": 2013,
    "developer": "Drinkbox Studios",
    "description": "\"Guacamelee! is a Metroid-vania style action-platformer set in a magical Mexican inspired world.\n\nThe game draws its inspiration from traditional Mexi...",
    "rating": 4.6,
    "reviewCount": 29,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1twc.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 149,
    "igdbId": 24493,
    "title": "Fate/Grand Order",
    "titleKo": "Fate/Grand Order",
    "genre": [
      "RPG",
      "어드벤처",
      "비주얼노벨"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2015,
    "developer": "Lasengle",
    "description": "Fate/Grand Order is a turn-based role-playing game with some visual novel elements set in the Fate/stay franchise, for iOS and Android.",
    "rating": 4.6,
    "reviewCount": 71,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1qq4.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 150,
    "igdbId": 126098,
    "title": "Half-Life: Alyx",
    "titleKo": "Half-Life: Alyx",
    "genre": [
      "슈팅",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "SteamVR"
    ],
    "releaseYear": 2020,
    "developer": "Valve",
    "description": "Half-Life: Alyx is Valve’s VR return to the Half-Life series. It’s the story of an impossible fight against a vicious alien race known as the Combine,...",
    "rating": 4.6,
    "reviewCount": 225,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co87vg.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 151,
    "igdbId": 141540,
    "title": "Disco Elysium: The Final Cut",
    "titleKo": "Disco Elysium: The Final Cut",
    "genre": [
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Google Stadia",
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "ZA/UM",
    "description": "Disco Elysium: The Final Cut is an enhanced edition of the original role-playing game developed and published by ZA/UM. It retains the core gameplay a...",
    "rating": 4.6,
    "reviewCount": 203,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2ve1.jpg",
    "tags": [
      "스릴러",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 152,
    "igdbId": 119402,
    "title": "The Witcher 3: Wild Hunt - Complete Edition",
    "titleKo": "The Witcher 3: Wild Hunt - Complete Edition",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2016,
    "developer": "CD Projekt RED",
    "description": "The Witcher 3: Wild Hunt – Complete Edition is a comprehensive release that includes the base game, both major expansions (Hearts of Stone and Blood a...",
    "rating": 4.6,
    "reviewCount": 197,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5uct.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 153,
    "igdbId": 338106,
    "title": "Donkey Kong Bananza",
    "titleKo": "Donkey Kong Bananza",
    "genre": [
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "releaseYear": 2025,
    "developer": "Nintendo EPD Production Group No. 8",
    "description": "Donkey Kong Bananza is exclusively on Nintendo Switch 2! Explore a vast underground world—by smashing your way through it! Bash, throw, and climb thro...",
    "rating": 4.6,
    "reviewCount": 68,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobd1q.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 154,
    "igdbId": 277807,
    "title": "Cyberpunk 2077: Ultimate Edition",
    "titleKo": "Cyberpunk 2077: Ultimate Edition",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2023,
    "developer": "CD Projekt RED",
    "description": "Cyberpunk 2077: Ultimate Edition is an open-world RPG containing two powerful adventures: the base game of Cyberpunk 2077, taking place in the dark fu...",
    "rating": 4.6,
    "reviewCount": 98,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7iy1.jpg",
    "tags": [
      "액션",
      "SF",
      "샌드박스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 155,
    "igdbId": 298526,
    "title": "Kingdom Come: Deliverance II",
    "titleKo": "Kingdom Come: Deliverance II",
    "genre": [
      "RPG",
      "시뮬레이션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Warhorse Studios",
    "description": "A thrilling story-driven action RPG, with a rich open world, set in 15th century Medieval Europe. Experience the ultimate medieval adventure - through...",
    "rating": 4.6,
    "reviewCount": 168,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8qmv.jpg",
    "tags": [
      "액션",
      "역사",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 156,
    "igdbId": 215769,
    "title": "Cyberpunk 2077: Phantom Liberty",
    "titleKo": "Cyberpunk 2077: Phantom Liberty",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2023,
    "developer": "CD Projekt RED",
    "description": "Phantom Liberty is a spy-thriller expansion for the open-world action RPG Cyberpunk 2077. The narrative centers on the aftermath of the President of t...",
    "rating": 4.6,
    "reviewCount": 223,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7566.jpg",
    "tags": [
      "액션",
      "SF",
      "샌드박스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 157,
    "igdbId": 7331,
    "title": "Uncharted 4: A Thief's End",
    "titleKo": "Uncharted 4: A Thief's End",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2016,
    "developer": "Naughty Dog",
    "description": "Several years after his last adventure, retired fortune hunter, Nathan Drake, is forced back into the world of thieves. With the stakes much more pers...",
    "rating": 4.6,
    "reviewCount": 2522,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r7h.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 158,
    "igdbId": 12503,
    "title": "The Witcher 3: Wild Hunt - Hearts of Stone",
    "titleKo": "The Witcher 3: Wild Hunt - Hearts of Stone",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2015,
    "developer": "CD Projekt RED",
    "description": "The Witcher 3: Wild Hunt – Hearts of Stone is the first major expansion for The Witcher 3: Wild Hunt, released in October 2015. It adds a new storylin...",
    "rating": 4.6,
    "reviewCount": 545,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1t7q.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 159,
    "igdbId": 9643,
    "title": "Return of the Obra Dinn",
    "titleKo": "Return of the Obra Dinn",
    "genre": [
      "퍼즐",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Lucas Pope",
    "description": "In this 1-bit first-person mystery game, a merchant ship called the Obra Dinn has appeared at a London harbor, years after being declared lost at sea....",
    "rating": 4.6,
    "reviewCount": 470,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co27j9.jpg",
    "tags": [
      "판타지",
      "역사",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 160,
    "igdbId": 196770,
    "title": "Sunflower Land",
    "titleKo": "Sunflower Land",
    "genre": [
      "시뮬레이션"
    ],
    "platform": [
      "Web browser"
    ],
    "releaseYear": 2022,
    "developer": "Thought Farm PTY LTD",
    "description": "Farm, Gather, Cook, Raise Animals, Fish, Craft & Trade your NFTs in this Web3 RPG based farming simulator",
    "rating": 4.6,
    "reviewCount": 91,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co521n.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 161,
    "igdbId": 240009,
    "title": "Elden Ring: Shadow of the Erdtree",
    "titleKo": "Elden Ring: Shadow of the Erdtree",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2024,
    "developer": "FromSoftware",
    "description": "The Shadow of the Erdtree is a fully-fledged expansion that features an all-new story set in the Land of Shadow. It adds a whole new map with 70 new w...",
    "rating": 4.6,
    "reviewCount": 123,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7sly.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 162,
    "igdbId": 227211,
    "title": "S.T.A.L.K.E.R. G.A.M.M.A.",
    "titleKo": "S.T.A.L.K.E.R. G.A.M.M.A.",
    "genre": [
      "슈팅",
      "전술",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2018,
    "developer": "Grok",
    "description": "G.A.M.M.A. stands for Grok's Automated Modular Modpack for Anomaly.\n\nG.A.M.M.A. aims at providing a balanced survival, scavenging, cooking, crafting a...",
    "rating": 4.6,
    "reviewCount": 273,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5t7v.jpg",
    "tags": [
      "액션",
      "SF",
      "공포",
      "서바이벌",
      "샌드박스"
    ]
  },
  {
    "id": 163,
    "igdbId": 103337,
    "title": "Divinity: Original Sin II - Definitive Edition",
    "titleKo": "Divinity: Original Sin II - Definitive Edition",
    "genre": [
      "RPG",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "Mobile",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Larian Studios",
    "description": "There can only be one God. The Divine is dead. The Void approaches. And the powers lying dormant within you are soon to awaken. The battle for Divinit...",
    "rating": 4.6,
    "reviewCount": 147,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1y5o.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동",
      "스플릿스크린"
    ]
  },
  {
    "id": 164,
    "igdbId": 7789,
    "title": "The Binding of Isaac: Rebirth",
    "titleKo": "The Binding of Isaac: Rebirth",
    "genre": [
      "슈팅",
      "퍼즐",
      "RPG",
      "어드벤처",
      "인디",
      "아케이드"
    ],
    "platform": [
      "PS4",
      "Linux",
      "3DS",
      "PC",
      "Mobile",
      "Mac",
      "Wii U",
      "PlayStation Vita",
      "New Nintendo 3DS",
      "Xbox One"
    ],
    "releaseYear": 2014,
    "developer": "Edmund McMillen",
    "description": "The Binding of Isaac: Rebirth is a top down, procedurally-generated roguelike game, remade based on the original game The Binding of Isaac. You play a...",
    "rating": 4.6,
    "reviewCount": 533,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaare.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 165,
    "igdbId": 236663,
    "title": "Metroid Prime Remastered",
    "titleKo": "Metroid Prime Remastered",
    "genre": [
      "슈팅",
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "Retro Studios",
    "description": "Get behind the visor of intergalactic bounty hunter Samus Aran in her critically-acclaimed first-person adventure.\n\nStep into the boots of Samus Aran ...",
    "rating": 4.6,
    "reviewCount": 82,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobbn9.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 166,
    "igdbId": 254339,
    "title": "Super Mario Bros. Wonder",
    "titleKo": "Super Mario Bros. Wonder",
    "genre": [
      "플랫포머"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "Nintendo EPD Production Group No. 10",
    "description": "The next evolution of 2D side-scrolling Super Mario Bros. games is headed to Nintendo Switch!\n\nWhen you touch a Wonder Flower in the game, the wonders...",
    "rating": 4.6,
    "reviewCount": 203,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6nnl.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 167,
    "igdbId": 94873,
    "title": "Sonic Mania Plus",
    "titleKo": "Sonic Mania Plus",
    "genre": [
      "플랫포머"
    ],
    "platform": [
      "PS4",
      "Mobile",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Headcannon",
    "description": "Sonic Mania Plus is an updated version of Sonic Mania that includes the Encore DLC. Digital versions of Sonic Mania on all platforms can be upgraded t...",
    "rating": 4.6,
    "reviewCount": 64,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob8we.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "협동",
      "스플릿스크린"
    ]
  },
  {
    "id": 168,
    "igdbId": 165192,
    "title": "The Elder Scrolls V: Skyrim - Anniversary Edition",
    "titleKo": "The Elder Scrolls V: Skyrim - Anniversary Edition",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "Bethesda Game Studios",
    "description": "The Elder Scrolls V: Skyrim - Anniversary Edition contains the full game plus all three expansions and over 500 pieces of unique content from Creation...",
    "rating": 4.6,
    "reviewCount": 71,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa9tq.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 169,
    "igdbId": 105420,
    "title": "Hollow Knight: Godmaster",
    "titleKo": "Hollow Knight: Godmaster",
    "genre": [
      "플랫포머",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Team Cherry",
    "description": "Godmaster was the fourth and final free content pack for Hollow Knight.",
    "rating": 4.5,
    "reviewCount": 28,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4hc2.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 170,
    "igdbId": 115289,
    "title": "Hollow Knight: Silksong",
    "titleKo": "Hollow Knight: Silksong",
    "genre": [
      "플랫포머",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Linux",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2025,
    "developer": "Team Cherry",
    "description": "Hollow Knight: Silksong is the epic sequel to Hollow Knight, the epic action-adventure of bugs and heroes. As the lethal hunter Hornet, journey to all...",
    "rating": 4.5,
    "reviewCount": 394,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobebu.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 171,
    "igdbId": 119074,
    "title": "Guacamelee! 2 Complete",
    "titleKo": "Guacamelee! 2 Complete",
    "genre": [
      "격투",
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Drinkbox Studios",
    "description": "Get the complete Guacamelee! 2 experience by picking up the game and both DLC packs together!\n\nThe celebrated metroidvania is here in its ultimate for...",
    "rating": 4.5,
    "reviewCount": 5,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2t2x.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "협동"
    ]
  },
  {
    "id": 172,
    "igdbId": 168668,
    "title": "Uncharted 4: A Thief's End - Remastered",
    "titleKo": "Uncharted 4: A Thief's End - Remastered",
    "genre": [
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2022,
    "developer": "Iron Galaxy Studios",
    "description": "A remastered version of Uncharted 4: A Thief's End included in the Uncharted: Legacy of Thieves Collection. It features multiple graphical options wit...",
    "rating": 4.5,
    "reviewCount": 71,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4eiw.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 173,
    "igdbId": 14647,
    "title": "Bloodborne: The Old Hunters",
    "titleKo": "Bloodborne: The Old Hunters",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2015,
    "developer": "FromSoftware",
    "description": "The Old Hunters is the first Expansion for Bloodborne. It features all-new locations, bosses, weapons, and armour.\n\nSet in a nightmare world where hun...",
    "rating": 4.5,
    "reviewCount": 160,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob99k.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 174,
    "igdbId": 112412,
    "title": "Final Fantasy XIV: Shadowbringers",
    "titleKo": "Final Fantasy XIV: Shadowbringers",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2019,
    "developer": "Square Enix",
    "description": "Final Fantasy XIV: Shadowbringers is the third expansion pack to Final Fantasy XIV Online. The expansion takes the Warrior of Light to the First, one ...",
    "rating": 4.5,
    "reviewCount": 75,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2cuw.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 175,
    "igdbId": 8593,
    "title": "The Legend of Zelda: Majora's Mask 3D",
    "titleKo": "The Legend of Zelda: Majora's Mask 3D",
    "genre": [
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "3DS"
    ],
    "releaseYear": 2015,
    "developer": "Grezzo",
    "description": "The Legend of Zelda: Majora's Mask 3D is a remake of the original Nintendo 64 game with more up-to-date graphics, streamlined UI and different additio...",
    "rating": 4.5,
    "reviewCount": 191,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9x9.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 176,
    "igdbId": 120710,
    "title": "The Henry Stickmin Collection",
    "titleKo": "The Henry Stickmin Collection",
    "genre": [
      "포인트앤클릭",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 2020,
    "developer": "PuffballsUnited",
    "description": "The Henry Stickmin Collection is a Newgrounds choose-your-own-path classic, reborn and revitalized. This 6-game epic culminates in multiple entirely c...",
    "rating": 4.5,
    "reviewCount": 73,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2mgv.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 177,
    "igdbId": 325594,
    "title": "Split Fiction",
    "titleKo": "Split Fiction",
    "genre": [
      "플랫포머",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "Nintendo Switch 2",
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Hazelight Studios",
    "description": "Split Fiction is a 2025 cooperative multiplayer game. It follows two writers, Mio Hudson and Zoe Foster, as they become trapped in their imaginations.",
    "rating": 4.5,
    "reviewCount": 181,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co95gf.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 178,
    "igdbId": 8773,
    "title": "Homeworld: Remastered Collection",
    "titleKo": "Homeworld: Remastered Collection",
    "genre": [
      "실시간전략",
      "시뮬레이션",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 2015,
    "developer": "Gearbox Software",
    "description": "Homeworld Remastered Collection updates and introduces the landmark space strategy games to modern audiences. The collection includes Homeworld and Ho...",
    "rating": 4.5,
    "reviewCount": 67,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rg1.jpg",
    "tags": [
      "SF",
      "전쟁",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 179,
    "igdbId": 347668,
    "title": "Resident Evil Requiem",
    "titleKo": "Resident Evil Requiem",
    "genre": [
      "슈팅",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "Nintendo Switch 2",
      "PC",
      "PS5"
    ],
    "releaseYear": 2026,
    "developer": "Capcom Development Division 1",
    "description": "Resident Evil Requiem is the ninth entry in the Resident Evil series. Experience terrifying survival horror with FBI analyst Grace Ashcroft, and dive ...",
    "rating": 4.5,
    "reviewCount": 95,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobmj0.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 180,
    "igdbId": 19686,
    "title": "Resident Evil 2",
    "titleKo": "Resident Evil 2",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "Mobile",
      "PS5",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2019,
    "developer": "Capcom Development Division 1",
    "description": "Resident Evil 2 is a remake of 1998's Resident Evil 2. The game was not developed with the intent of improving the original, but rather a reimagining ...",
    "rating": 4.5,
    "reviewCount": 1328,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1ir3.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 181,
    "igdbId": 118193,
    "title": "Toem",
    "titleKo": "Toem",
    "genre": [
      "퍼즐",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "Linux",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "Something We Made",
    "description": "An aesthetic adventure with the premise of enjoying the little things!\nToem is an adventure game, it aims to capture the curiosity of a child! Should ...",
    "rating": 4.5,
    "reviewCount": 68,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co97ni.jpg",
    "tags": [
      "판타지",
      "키즈",
      "싱글플레이"
    ]
  },
  {
    "id": 182,
    "igdbId": 8492,
    "title": "Lisa: The Painful",
    "titleKo": "Lisa: The Painful",
    "genre": [
      "RPG",
      "턴제전략",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mac"
    ],
    "releaseYear": 2014,
    "developer": "Dingaling",
    "description": "Lisa is a quirky side-scrolling RPG set in a post-apocalyptic wasteland. Beneath the charming and funny exterior is a world full of disgust and moral ...",
    "rating": 4.5,
    "reviewCount": 139,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1odr.jpg",
    "tags": [
      "공포",
      "서바이벌",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 183,
    "igdbId": 146761,
    "title": "Outer Wilds: Echoes of the Eye",
    "titleKo": "Outer Wilds: Echoes of the Eye",
    "genre": [
      "퍼즐",
      "시뮬레이션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "Mobius Digital",
    "description": "The Hearthian space program has detected an anomaly that canʼt be attributed to any known location in the solar system. Grab your flashlight and prepa...",
    "rating": 4.5,
    "reviewCount": 81,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3wbp.jpg",
    "tags": [
      "액션",
      "SF",
      "오픈월드",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 184,
    "igdbId": 135999,
    "title": "Tetris Effect: Connected",
    "titleKo": "Tetris Effect: Connected",
    "genre": [
      "음악",
      "퍼즐",
      "인디",
      "아케이드"
    ],
    "platform": [
      "Meta Quest 2",
      "Xbox Series",
      "PlayStation VR2",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch",
      "Oculus Quest"
    ],
    "releaseYear": 2020,
    "developer": "Monstars",
    "description": "Tetris Effect: Connected adds an all-new robust multiplayer expansion to the huge variety of addictive and innovative single-player modes that Tetris ...",
    "rating": 4.5,
    "reviewCount": 83,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7kus.jpg",
    "tags": [
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 185,
    "igdbId": 185246,
    "title": "Alan Wake II",
    "titleKo": "Alan Wake II",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2023,
    "developer": "Remedy Entertainment",
    "description": "Alan Wake 2 marks Remedy Entertainment’s first foray into the survival horror genre. Ritualistic murders in a small town. A writer trapped in a nightm...",
    "rating": 4.5,
    "reviewCount": 277,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6jar.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 186,
    "igdbId": 277143,
    "title": "The Last of Us Part II Remastered",
    "titleKo": "The Last of Us Part II Remastered",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Naughty Dog",
    "description": "Experience the winner of over 300 Game of the Year awards now with an array of technical enhancements that make The Last of Us Part Il Remastered the ...",
    "rating": 4.5,
    "reviewCount": 158,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa1gr.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 187,
    "igdbId": 170777,
    "title": "Deltarune: Chapter 2",
    "titleKo": "Deltarune: Chapter 2",
    "genre": [
      "RPG",
      "턴제전략",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "tobyfox",
    "description": "Deltarune: Chapter 2 is the next installment of the sequel to beloved indie darling Undertale...in a different world! This time around, two more class...",
    "rating": 4.5,
    "reviewCount": 54,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co67ze.jpg",
    "tags": [
      "판타지",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 188,
    "igdbId": 72870,
    "title": "Horizon Zero Dawn: Complete Edition",
    "titleKo": "Horizon Zero Dawn: Complete Edition",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC"
    ],
    "releaseYear": 2017,
    "developer": "Guerrilla Games",
    "description": "In an era where machines roam the land and mankind is no longer the dominant species, a young hunter named Aloy embarks on a journey to discover her d...",
    "rating": 4.5,
    "reviewCount": 205,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2tem.jpg",
    "tags": [
      "액션",
      "SF",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 189,
    "igdbId": 138227,
    "title": "Super Mario 3D World + Bowser's Fury",
    "titleKo": "Super Mario 3D World + Bowser's Fury",
    "genre": [
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch 2",
      "Nintendo Switch"
    ],
    "releaseYear": 2021,
    "developer": "Nintendo EPD Production Group No. 8",
    "description": "The Super Mario 3D World + Bowser’s Fury game features the same lively co-op gameplay, creative levels and power-ups as the original game, but with ad...",
    "rating": 4.5,
    "reviewCount": 111,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobb2d.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 190,
    "igdbId": 134606,
    "title": "Demon's Souls",
    "titleKo": "Demon's Souls",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS5"
    ],
    "releaseYear": 2020,
    "developer": "Bluepoint Games",
    "description": "Entirely rebuilt from the ground up and masterfully enhanced, Demon's Souls is a remake of the 2009 release that introduces the horrors of a fog-laden...",
    "rating": 4.5,
    "reviewCount": 212,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2kj9.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 191,
    "igdbId": 152063,
    "title": "Death Stranding: Director's Cut",
    "titleKo": "Death Stranding: Director's Cut",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "Mobile",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2021,
    "developer": "Kojima Productions",
    "description": "Death Stranding is an action game set in a post-apocalyptic United States. Players control Sam Porter Bridges, a courier tasked with reconnecting isol...",
    "rating": 4.5,
    "reviewCount": 132,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4rjc.jpg",
    "tags": [
      "액션",
      "SF",
      "서바이벌",
      "스텔스",
      "오픈월드"
    ]
  },
  {
    "id": 192,
    "igdbId": 279634,
    "title": "Dragon Ball: Sparking! Zero",
    "titleKo": "Dragon Ball: Sparking! Zero",
    "genre": [
      "격투"
    ],
    "platform": [
      "Xbox Series",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Nintendo Switch"
    ],
    "releaseYear": 2024,
    "developer": "Spike Chunsoft",
    "description": "Dragon Ball: Sparking! Zero takes the legendary gameplay of the Budokai Tenkaichi series and raises it to whole new levels. Make yours the destructive...",
    "rating": 4.5,
    "reviewCount": 76,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8bhn.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "스플릿스크린"
    ]
  },
  {
    "id": 193,
    "igdbId": 13177,
    "title": "The Binding of Isaac: Afterbirth",
    "titleKo": "The Binding of Isaac: Afterbirth",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2015,
    "developer": "Nicalis, Inc.",
    "description": "The Binding of Isaac: Afterbirth is the massively updated expansion to 2014's roguelike of the year, The Binding of Isaac: Rebirth. Following Isaac on...",
    "rating": 4.5,
    "reviewCount": 113,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co20ul.jpg",
    "tags": [
      "액션",
      "판타지",
      "공포",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 194,
    "igdbId": 133236,
    "title": "Final Fantasy VII Rebirth",
    "titleKo": "Final Fantasy VII Rebirth",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "Nintendo Switch 2",
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Square Enix Creative Business Unit I",
    "description": "Final Fantasy VII Rebirth is the second entry in the Final Fantasy VII remake project, which retells the story of the genre-redefining RPG across thre...",
    "rating": 4.5,
    "reviewCount": 136,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9k6.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 195,
    "igdbId": 153700,
    "title": "Ghost of Tsushima: Director's Cut",
    "titleKo": "Ghost of Tsushima: Director's Cut",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "PS5"
    ],
    "releaseYear": 2021,
    "developer": "Sucker Punch Productions",
    "description": "Ghost of Tsushima: Director's Cut Includes:\n- Full game.\n- Iki Island expansion: New story, mini-games, enemy types and more.\n- Legends online co-op m...",
    "rating": 4.5,
    "reviewCount": 251,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3p5f.jpg",
    "tags": [
      "액션",
      "역사",
      "스텔스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 196,
    "igdbId": 26845,
    "title": "Fire Emblem: Three Houses",
    "titleKo": "Fire Emblem: Three Houses",
    "genre": [
      "RPG",
      "전략",
      "턴제전략",
      "전술",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Intelligent Systems",
    "description": "Here, order is maintained by the Church of Seiros, which hosts the prestigious Officer’s Academy within its headquarters. You are invited to teach one...",
    "rating": 4.5,
    "reviewCount": 317,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1n8t.jpg",
    "tags": [
      "판타지",
      "전쟁",
      "싱글플레이"
    ]
  },
  {
    "id": 197,
    "igdbId": 2135,
    "title": "Bayonetta 2",
    "titleKo": "Bayonetta 2",
    "genre": [
      "슈팅",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Wii U"
    ],
    "releaseYear": 2014,
    "developer": "PlatinumGames",
    "description": "The witching hour strikes again. Brimming with intricate battles that take place in, on and all over epic set pieces, Bayonetta 2 finds our sassy hero...",
    "rating": 4.5,
    "reviewCount": 252,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9e9.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 198,
    "igdbId": 141503,
    "title": "Forza Horizon 5",
    "titleKo": "Forza Horizon 5",
    "genre": [
      "레이싱"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2021,
    "developer": "Playground Games",
    "description": "Your Ultimate Horizon Adventure awaits! Explore the vibrant and ever-evolving open-world landscapes of Mexico with limitless, fun driving action in hu...",
    "rating": 4.5,
    "reviewCount": 327,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3ofx.jpg",
    "tags": [
      "액션",
      "오픈월드",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 199,
    "igdbId": 168670,
    "title": "Uncharted: Legacy of Thieves Collection",
    "titleKo": "Uncharted: Legacy of Thieves Collection",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2022,
    "developer": "Naughty Dog",
    "description": "Uncharted: Legacy of Thieves Collection is a remastered collection of two games in the Uncharted saga: Uncharted 4: A Thief’s End and Uncharted: The L...",
    "rating": 4.5,
    "reviewCount": 88,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3swl.jpg",
    "tags": [
      "액션",
      "역사",
      "싱글플레이"
    ]
  },
  {
    "id": 200,
    "igdbId": 9602,
    "title": "Super Smash Bros. for Wii U",
    "titleKo": "Super Smash Bros. for Wii U",
    "genre": [
      "격투",
      "플랫포머"
    ],
    "platform": [
      "Wii U"
    ],
    "releaseYear": 2014,
    "developer": "Sora",
    "description": "Super Smash Bros. for Wii U is the fourth console-based entry in the popular Super Smash Bros. series of fighting games. With an even larger roster of...",
    "rating": 4.5,
    "reviewCount": 337,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co213x.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "파티",
      "싱글플레이"
    ]
  },
  {
    "id": 201,
    "igdbId": 11800,
    "title": "Divinity: Original Sin II",
    "titleKo": "Divinity: Original Sin II",
    "genre": [
      "RPG",
      "전략",
      "턴제전략",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Mobile",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "Larian Studios",
    "description": "Divinity: Original Sin II is a single- and multiplayer top-down, party-based role-playing game with pen & paper RPG-like levels of freedom. It feature...",
    "rating": 4.5,
    "reviewCount": 439,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1y5v.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 202,
    "igdbId": 305152,
    "title": "Clair Obscur: Expedition 33",
    "titleKo": "Clair Obscur: Expedition 33",
    "genre": [
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Sandfall Interactive",
    "description": "Lead the members of Expedition 33 on their quest to destroy the Paintress so that she can never paint death again. Explore a world of wonders inspired...",
    "rating": 4.5,
    "reviewCount": 715,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9gam.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 203,
    "igdbId": 144024,
    "title": "Final Fantasy VII Remake Intergrade",
    "titleKo": "Final Fantasy VII Remake Intergrade",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "Nintendo Switch 2",
      "PC",
      "PS5"
    ],
    "releaseYear": 2021,
    "developer": "Square Enix Creative Business Unit I",
    "description": "Final Fantasy VII Remake Intergrade is an enhanced and expanded version of Final Fantasy VII Remake that features a new episode starring Yuffie and in...",
    "rating": 4.5,
    "reviewCount": 113,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9hh.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 204,
    "igdbId": 6440,
    "title": "Monster Hunter 4 Ultimate",
    "titleKo": "Monster Hunter 4 Ultimate",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "3DS"
    ],
    "releaseYear": 2014,
    "developer": "Capcom",
    "description": "Monster Hunter 4 Ultimate (called Monster Hunter 4G in Japan) is the newest installment in the popular Monster Hunter series, which has sold more than...",
    "rating": 4.4,
    "reviewCount": 67,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gkk.jpg",
    "tags": [
      "액션",
      "판타지",
      "샌드박스",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 205,
    "igdbId": 37094,
    "title": "Shadow of the Colossus",
    "titleKo": "Shadow of the Colossus",
    "genre": [
      "플랫포머",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2018,
    "developer": "Bluepoint Games",
    "description": "Tales speak of an ancient land where creatures the size of mountains, roam the majestic landscape. Bound to the land, these creatures hold a key to a ...",
    "rating": 4.4,
    "reviewCount": 373,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobmel.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 206,
    "igdbId": 110069,
    "title": "Dragon Quest XI S: Echoes of an Elusive Age - Definitive Edition",
    "titleKo": "Dragon Quest XI S: Echoes of an Elusive Age - Definitive Edition",
    "genre": [
      "RPG",
      "턴제전략",
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "PS4",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Square Enix Business Division 6",
    "description": "Ready for a grand adventure filled with memorable characters, an enchanting story and classic RPG gameplay that can be taken on the go? This definitiv...",
    "rating": 4.4,
    "reviewCount": 86,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1x9f.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 207,
    "igdbId": 142415,
    "title": "Indiana Jones and the Great Circle",
    "titleKo": "Indiana Jones and the Great Circle",
    "genre": [
      "퍼즐",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "Nintendo Switch 2",
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "MachineGames",
    "description": "Uncover one of history’s greatest mysteries in Indiana Jones and the Great Circle, a first-person, single-player adventure set between the events of R...",
    "rating": 4.4,
    "reviewCount": 201,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7nbc.jpg",
    "tags": [
      "액션",
      "역사",
      "스텔스",
      "싱글플레이"
    ]
  },
  {
    "id": 208,
    "igdbId": 54612,
    "title": "Fallout 4: Game of the Year Edition",
    "titleKo": "Fallout 4: Game of the Year Edition",
    "genre": [
      "슈팅",
      "RPG"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "Bethesda Game Studios",
    "description": "Return to the Wasteland today with Fallout 4: Game of the Year Edition. With all the latest gameplay updates (including Survival mode), graphical enha...",
    "rating": 4.4,
    "reviewCount": 74,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1u4f.jpg",
    "tags": [
      "액션",
      "SF",
      "샌드박스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 209,
    "igdbId": 79864,
    "title": "The Talos Principle II",
    "titleKo": "The Talos Principle II",
    "genre": [
      "퍼즐",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2023,
    "developer": "Croteam",
    "description": "The Talos Principle II is a thought-provoking first-person puzzle experience that greatly expands on the first game's philosophical themes and stunnin...",
    "rating": 4.4,
    "reviewCount": 56,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6jbl.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 210,
    "igdbId": 136604,
    "title": "Control: Ultimate Edition",
    "titleKo": "Control: Ultimate Edition",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "Xbox Series",
      "PS4",
      "visionOS",
      "PC",
      "Mobile",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Remedy Entertainment",
    "description": "Control Ultimate Edition contains the main game and all previously released Expansions (\"The Foundation\" and \"AWE\") in one great value package. Winner...",
    "rating": 4.4,
    "reviewCount": 108,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2ewb.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 211,
    "igdbId": 2350,
    "title": "Mario Kart 8",
    "titleKo": "Mario Kart 8",
    "genre": [
      "레이싱",
      "아케이드"
    ],
    "platform": [
      "Wii U"
    ],
    "releaseYear": 2014,
    "developer": "Nintendo EAD Software Development Group No.1",
    "description": "Turn your racing experience upside down! Nintendo’s Mario Kart franchise comes to the Wii U console in full HD, introducing new racing circuit designs...",
    "rating": 4.4,
    "reviewCount": 681,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co213q.jpg",
    "tags": [
      "액션",
      "판타지",
      "키즈",
      "파티",
      "싱글플레이"
    ]
  },
  {
    "id": 212,
    "igdbId": 222341,
    "title": "Silent Hill 2",
    "titleKo": "Silent Hill 2",
    "genre": [
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Bloober Team",
    "description": "Silent Hill 2 Remake is a ground-up reimagining of the 2001 psychological horror game. It follows James Sunderland as he searches for his deceased wif...",
    "rating": 4.4,
    "reviewCount": 250,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coavaf.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 213,
    "igdbId": 119295,
    "title": "Microsoft Flight Simulator",
    "titleKo": "Microsoft Flight Simulator",
    "genre": [
      "시뮬레이션"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "Asobo Studio",
    "description": "Microsoft Flight Simulator is the next generation of one of the most beloved simulation franchises. From light planes to wide-body jets, fly highly de...",
    "rating": 4.4,
    "reviewCount": 118,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2dqk.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 214,
    "igdbId": 28210,
    "title": "Dark Souls III: The Fire Fades Edition",
    "titleKo": "Dark Souls III: The Fire Fades Edition",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "FromSoftware",
    "description": "Dark Souls III: The Fire Fades Edition is a complete edition of Dark Souls III, released in April 2017. It includes the base game along with both DLC ...",
    "rating": 4.4,
    "reviewCount": 60,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4990.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 215,
    "igdbId": 26764,
    "title": "Mario Kart 8 Deluxe",
    "titleKo": "Mario Kart 8 Deluxe",
    "genre": [
      "레이싱",
      "아케이드"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Nintendo EPD Production Group No. 9",
    "description": "Hit the road with the definitive version of Mario Kart 8 and play anytime, anywhere! Race your friends or battle them in a revised battle mode on new ...",
    "rating": 4.4,
    "reviewCount": 617,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co213p.jpg",
    "tags": [
      "액션",
      "판타지",
      "키즈",
      "파티",
      "싱글플레이"
    ]
  },
  {
    "id": 216,
    "igdbId": 252647,
    "title": "Persona 3 Reload",
    "titleKo": "Persona 3 Reload",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2024,
    "developer": "P Studio",
    "description": "Step into the shoes of a transfer student thrust into an unexpected fate when entering the hour \"hidden\" between one day and the next. Awaken an incre...",
    "rating": 4.4,
    "reviewCount": 110,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6z12.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 217,
    "igdbId": 149657,
    "title": "Blue Prince",
    "titleKo": "Blue Prince",
    "genre": [
      "퍼즐",
      "전략",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2025,
    "developer": "Dogubomb",
    "description": "Welcome to Mt. Holly, where every dawn unveils a new mystery. Navigate through shifting corridors and ever-changing chambers in this genre-defying str...",
    "rating": 4.4,
    "reviewCount": 102,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9mzd.jpg",
    "tags": [
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 218,
    "igdbId": 7767,
    "title": "Mini Metro",
    "titleKo": "Mini Metro",
    "genre": [
      "퍼즐",
      "시뮬레이션",
      "전략",
      "인디",
      "아케이드"
    ],
    "platform": [
      "PS4",
      "Linux",
      "Mobile",
      "PC",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2015,
    "developer": "Dinosaur Polo Club",
    "description": "Mini Metro is a strategy simulation game about designing a subway map for a growing city. Draw lines between stations and start your trains running. A...",
    "rating": 4.4,
    "reviewCount": 135,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2561.jpg",
    "tags": [
      "경영",
      "샌드박스",
      "교육",
      "싱글플레이"
    ]
  },
  {
    "id": 219,
    "igdbId": 19565,
    "title": "Marvel's Spider-Man",
    "titleKo": "Marvel's Spider-Man",
    "genre": [
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2018,
    "developer": "Insomniac Games",
    "description": "Starring the world’s most iconic Super Hero, Spider-Man features the acrobatic abilities, improvisation and web-slinging that the wall-crawler is famo...",
    "rating": 4.4,
    "reviewCount": 2008,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1r77.jpg",
    "tags": [
      "액션",
      "스텔스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 220,
    "igdbId": 113344,
    "title": "Monster Hunter: World - Iceborne",
    "titleKo": "Monster Hunter: World - Iceborne",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2019,
    "developer": "Capcom",
    "description": "Let your hunting instinct take you further than ever! \"Iceborne\" is a massive expansion that picks up after the ending of Monster Hunter: World and op...",
    "rating": 4.4,
    "reviewCount": 88,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1pds.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 221,
    "igdbId": 388747,
    "title": "Marble Racing Manager",
    "titleKo": "Marble Racing Manager",
    "genre": [
      "시뮬레이션"
    ],
    "platform": [
      "Web browser"
    ],
    "releaseYear": 2025,
    "developer": "Pixel by Pixel Studios",
    "description": "Marble Racing Manager is an idle racing game where players collect and manage marbles that compete automatically. Players begin with free gems to purc...",
    "rating": 4.4,
    "reviewCount": 60,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobqc9.jpg",
    "tags": [
      "싱글플레이",
      "MMO"
    ]
  },
  {
    "id": 222,
    "igdbId": 134582,
    "title": "Ratchet & Clank: Rift Apart",
    "titleKo": "Ratchet & Clank: Rift Apart",
    "genre": [
      "슈팅",
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2021,
    "developer": "Insomniac Games",
    "description": "Go dimension-hopping with Ratchet and Clank as they take on an evil emperor from another reality. Jump between action-packed worlds and beyond at mind...",
    "rating": 4.4,
    "reviewCount": 306,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2str.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 223,
    "igdbId": 5503,
    "title": "Batman: Arkham Knight",
    "titleKo": "Batman: Arkham Knight",
    "genre": [
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2015,
    "developer": "Rocksteady Studios",
    "description": "Batman: Arkham Knight is an action-adventure game developed by Rocksteady Studios, released in 2015. It is the final installment in the Arkham series....",
    "rating": 4.4,
    "reviewCount": 1460,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagib.jpg",
    "tags": [
      "액션",
      "스릴러",
      "스텔스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 224,
    "igdbId": 12579,
    "title": "Danganronpa V3: Killing Harmony",
    "titleKo": "Danganronpa V3: Killing Harmony",
    "genre": [
      "포인트앤클릭",
      "어드벤처",
      "비주얼노벨"
    ],
    "platform": [
      "PS4",
      "Mobile",
      "PC",
      "PlayStation Vita",
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Spike Chunsoft",
    "description": "Welcome to a new world of Danganronpa, and prepare yourself for the biggest, most exhilarating episode yet. Set in a “psycho-cool” environment, a new ...",
    "rating": 4.4,
    "reviewCount": 209,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1u57.jpg",
    "tags": [
      "SF",
      "스릴러",
      "서바이벌",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 225,
    "igdbId": 458,
    "title": "StarCraft II: Legacy of the Void",
    "titleKo": "StarCraft II: Legacy of the Void",
    "genre": [
      "실시간전략",
      "전략"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 2015,
    "developer": "Blizzard Entertainment",
    "description": "You are Hierarch Artanis, leader of the mighty protoss race. Years ago, your homeworld of Aiur fell to the merciless zerg Swarm. Now, at long last, yo...",
    "rating": 4.4,
    "reviewCount": 204,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co52n6.jpg",
    "tags": [
      "액션",
      "SF",
      "전쟁",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 226,
    "igdbId": 55935,
    "title": "Doki Doki Literature Club!",
    "titleKo": "Doki Doki Literature Club!",
    "genre": [
      "어드벤처",
      "인디",
      "비주얼노벨"
    ],
    "platform": [
      "Linux",
      "Mobile",
      "PC",
      "Mac"
    ],
    "releaseYear": 2017,
    "developer": "Team Salvato",
    "description": "The Literature Club is full of cute girls! Will you write the way into their heart? This game is not suitable for children or those who are easily dis...",
    "rating": 4.4,
    "reviewCount": 509,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6p5e.jpg",
    "tags": [
      "공포",
      "로맨스",
      "싱글플레이"
    ]
  },
  {
    "id": 227,
    "igdbId": 251833,
    "title": "Balatro",
    "titleKo": "Balatro",
    "genre": [
      "전략",
      "턴제전략",
      "인디",
      "카드/보드게임"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Nintendo Switch 2",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2024,
    "developer": "LocalThunk",
    "description": "Balatro is a deck-building roguelite in which players construct poker hands to earn chips and overcome enemy blinds. The game features mechanics for e...",
    "rating": 4.4,
    "reviewCount": 327,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9f4g.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 228,
    "igdbId": 41621,
    "title": "Football Manager 2019",
    "titleKo": "Football Manager 2019",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile",
      "PC",
      "Mac"
    ],
    "releaseYear": 2018,
    "developer": "Sports Interactive",
    "description": "Football Manager 2019 is YOUR opportunity to take control of the club you love when the new season begins on November 2nd. New features and upgrades b...",
    "rating": 4.4,
    "reviewCount": 64,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1njl.jpg",
    "tags": [
      "경영",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 229,
    "igdbId": 166722,
    "title": "The Case of the Golden Idol",
    "titleKo": "The Case of the Golden Idol",
    "genre": [
      "포인트앤클릭",
      "퍼즐",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2022,
    "developer": "Color Gray Games",
    "description": "A new kind of detective game that allows you to think and investigate freely. Discover clues surrounding 12 strange and gruesome deaths and build your...",
    "rating": 4.4,
    "reviewCount": 80,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9tog.jpg",
    "tags": [
      "스릴러",
      "역사",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 230,
    "igdbId": 28337,
    "title": "13 Sentinels: Aegis Rim",
    "titleKo": "13 Sentinels: Aegis Rim",
    "genre": [
      "시뮬레이션",
      "전략",
      "전술",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Vanillaware",
    "description": "Uncover the truth and delve into a 2D sidescrolling adventure featuring gorgeous art and environments. Then, battle the kaiju in fast-paced, top-down ...",
    "rating": 4.4,
    "reviewCount": 117,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2uls.jpg",
    "tags": [
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 231,
    "igdbId": 26940,
    "title": "The Banner Saga 3",
    "titleKo": "The Banner Saga 3",
    "genre": [
      "RPG",
      "시뮬레이션",
      "전략",
      "턴제전략",
      "전술",
      "인디"
    ],
    "platform": [
      "PS4",
      "Mobile",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Stoic",
    "description": "Banner Saga 3 is the final dramatic chapter in the mature, story-driven Viking RPG series which has won over 20 awards and has been nominated for 4 BA...",
    "rating": 4.4,
    "reviewCount": 66,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rcv.jpg",
    "tags": [
      "판타지",
      "역사",
      "싱글플레이"
    ]
  },
  {
    "id": 232,
    "igdbId": 191411,
    "title": "Xenoblade Chronicles 3",
    "titleKo": "Xenoblade Chronicles 3",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2022,
    "developer": "Monolith Soft",
    "description": "A vast world awaits in Xenoblade Chronicles 3, the next game in the acclaimed RPG series from developer Monolithsoft. Players will step into the roles...",
    "rating": 4.4,
    "reviewCount": 63,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4ocq.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 233,
    "igdbId": 6739,
    "title": "Black Mesa",
    "titleKo": "Black Mesa",
    "genre": [
      "슈팅",
      "플랫포머",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Linux",
      "PC"
    ],
    "releaseYear": 2020,
    "developer": "Crowbar Collective",
    "description": "Black Mesa is a re-envisioning of Valve Software's classic science fiction first person shooter, Half-Life. Powered by Source Engine, You will re-visi...",
    "rating": 4.4,
    "reviewCount": 529,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co20n4.jpg",
    "tags": [
      "액션",
      "SF",
      "전쟁",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 234,
    "igdbId": 279661,
    "title": "Monster Hunter Wilds",
    "titleKo": "Monster Hunter Wilds",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Capcom",
    "description": "The unbridled force of nature runs wild and relentless, with environments transforming drastically from one moment to the next. This is a story of mon...",
    "rating": 4.4,
    "reviewCount": 64,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co904o.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 235,
    "igdbId": 14177,
    "title": "Divinity: Original Sin - Enhanced Edition",
    "titleKo": "Divinity: Original Sin - Enhanced Edition",
    "genre": [
      "RPG",
      "전략",
      "턴제전략",
      "전술",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2015,
    "developer": "Larian Studios",
    "description": "Divinity Original Sin: Enhanced Edition Edition is a much lauded Role-Playing-Game that blends deep customization and humor with dynamic turn based co...",
    "rating": 4.4,
    "reviewCount": 144,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2v6a.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동",
      "스플릿스크린"
    ]
  },
  {
    "id": 236,
    "igdbId": 27979,
    "title": "Kingdom Hearts HD 1.5 + 2.5 Remix",
    "titleKo": "Kingdom Hearts HD 1.5 + 2.5 Remix",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "Square Enix 1st Production Department",
    "description": "Kingdom Hearts HD 1.5 + 2.5 Remix is an HD remastered collection of 6 unforgettable Kingdom Hearts experiences. Kingdom Hearts HD 1.5 + 2.5 Remix is t...",
    "rating": 4.4,
    "reviewCount": 66,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co312w.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 237,
    "igdbId": 26766,
    "title": "Xenoblade Chronicles 2",
    "titleKo": "Xenoblade Chronicles 2",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Monolith Soft",
    "description": "The next adventure is on the Nintendo Switch console set on the backs of colossal, living Titans. Discover each Titan's diverse regions, culture, wild...",
    "rating": 4.4,
    "reviewCount": 202,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob8r2.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 238,
    "igdbId": 26848,
    "title": "Shovel Knight: Treasure Trove",
    "titleKo": "Shovel Knight: Treasure Trove",
    "genre": [
      "플랫포머",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS3",
      "PS4",
      "Linux",
      "3DS",
      "PC",
      "Mac",
      "Wii U",
      "PlayStation Vita",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Yacht Club Games",
    "description": "Shovel Knight: Treasure Trove is the full and complete edition of Shovel Knight, a sweeping classic action-adventure game series with awesome gameplay...",
    "rating": 4.4,
    "reviewCount": 117,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gsx.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 239,
    "igdbId": 21762,
    "title": "Dying Light: The Following - Enhanced Edition",
    "titleKo": "Dying Light: The Following - Enhanced Edition",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2016,
    "developer": "Techland",
    "description": "Dying Light: The Following - Enhanced Edition takes parkour-fueled zombie survival to a whole new level. Enjoy the definitive Dying Light experience w...",
    "rating": 4.4,
    "reviewCount": 80,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6619.jpg",
    "tags": [
      "액션",
      "공포",
      "서바이벌",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 240,
    "igdbId": 14723,
    "title": "Final Fantasy XIV: Heavensward",
    "titleKo": "Final Fantasy XIV: Heavensward",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Xbox Series",
      "PS3",
      "PS4",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2015,
    "developer": "Square Enix",
    "description": "Final Fantasy XIV: Heavensward is the first expansion pack to Final Fantasy XIV Online. The expansion takes the Warriors of Light journey to Ishgard a...",
    "rating": 4.4,
    "reviewCount": 73,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co30f9.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 241,
    "igdbId": 20098,
    "title": "FTL: Advanced Edition",
    "titleKo": "FTL: Advanced Edition",
    "genre": [
      "전략"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mobile",
      "Mac"
    ],
    "releaseYear": 2014,
    "developer": "Subset Games",
    "description": "FTL: Advanced Edition features:\n- New systems, playable ships, alien race, weapons, drones, and more!\n- A new sector with new events, written by Tom J...",
    "rating": 4.4,
    "reviewCount": 54,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1ni7.jpg",
    "tags": [
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 242,
    "igdbId": 26916,
    "title": "Dark Souls III: The Ringed City",
    "titleKo": "Dark Souls III: The Ringed City",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "FromSoftware",
    "description": "Dark Souls III: The Ringed City is the second DLC expansion for Dark Souls III, released in March 2017. It introduces the Ringed City, a new area at t...",
    "rating": 4.4,
    "reviewCount": 112,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co28fq.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 243,
    "igdbId": 7344,
    "title": "Ori and the Blind Forest",
    "titleKo": "Ori and the Blind Forest",
    "genre": [
      "플랫포머",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2015,
    "developer": "Moon Studios",
    "description": "The forest of Nibel is dying. After a powerful storm sets a series of devastating events in motion, an unlikely hero must journey to find his courage ...",
    "rating": 4.4,
    "reviewCount": 1465,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1y41.jpg",
    "tags": [
      "액션",
      "판타지",
      "스릴러",
      "싱글플레이"
    ]
  },
  {
    "id": 244,
    "igdbId": 14741,
    "title": "Psychonauts 2",
    "titleKo": "Psychonauts 2",
    "genre": [
      "플랫포머",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Linux",
      "PC",
      "PS5",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2021,
    "developer": "Double Fine Productions",
    "description": "Psychonauts 2 is a platform-adventure game developed by Double Fine Productions and released in 2021. It continues the story of Razputin “Raz” Aquato,...",
    "rating": 4.4,
    "reviewCount": 197,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1sod.jpg",
    "tags": [
      "액션",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 245,
    "igdbId": 135818,
    "title": "Pizza Tower",
    "titleKo": "Pizza Tower",
    "genre": [
      "플랫포머",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PC",
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "Tour De Pizza",
    "description": "Pizza Tower is a 2D platformer mainly inspired by Wario Land and Earthworm Jim. The game has over-the-top hand-drawn animations and music. You play as...",
    "rating": 4.4,
    "reviewCount": 73,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5uu1.jpg",
    "tags": [
      "액션",
      "코미디",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 246,
    "igdbId": 239064,
    "title": "Grand Theft Auto V",
    "titleKo": "Grand Theft Auto V",
    "genre": [
      "슈팅",
      "레이싱",
      "아케이드"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2015,
    "developer": "Rockstar North",
    "description": "This bundle contains the original version of Grand Theft Auto V, the standalone game Grand Theft Auto Online and the story mode add-on of Grand Theft ...",
    "rating": 4.4,
    "reviewCount": 305,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9751.jpg",
    "tags": [
      "액션",
      "샌드박스",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 247,
    "igdbId": 103221,
    "title": "Tetris Effect",
    "titleKo": "Tetris Effect",
    "genre": [
      "음악",
      "퍼즐"
    ],
    "platform": [
      "PS4",
      "PlayStation VR",
      "PC",
      "SteamVR",
      "Oculus Rift",
      "Oculus Quest"
    ],
    "releaseYear": 2018,
    "developer": "Resonair",
    "description": "Named after a real-world phenomenon where players' brains are so engrossed that images of the iconic falling Tetrimino blocks linger in their vision, ...",
    "rating": 4.4,
    "reviewCount": 95,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2kfy.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 248,
    "igdbId": 27304,
    "title": "Ys VIII: Lacrimosa of Dana",
    "titleKo": "Ys VIII: Lacrimosa of Dana",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "PS4",
      "PC",
      "PS5",
      "PlayStation Vita",
      "Nintendo Switch"
    ],
    "releaseYear": 2016,
    "developer": "Nihon Falcom",
    "description": "Ys returns with a brand new adventure for the first time in 8 years! Adol awakens shipwrecked and stranded on a cursed island. There, he and the other...",
    "rating": 4.4,
    "reviewCount": 84,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co234k.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 249,
    "igdbId": 7444,
    "title": "Shovel Knight",
    "titleKo": "Shovel Knight",
    "genre": [
      "플랫포머",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS3",
      "PS4",
      "Linux",
      "3DS",
      "PC",
      "Mac",
      "Wii U",
      "PlayStation Vita",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2014,
    "developer": "Yacht Club Games",
    "description": "Shovel Knight is a sweeping classic action adventure game with awesome gameplay, memorable characters, and an 8-bit retro aesthetic. It's a hot mashup...",
    "rating": 4.4,
    "reviewCount": 532,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobaa7.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 250,
    "igdbId": 194821,
    "title": "Nine Sols",
    "titleKo": "Nine Sols",
    "genre": [
      "플랫포머",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2024,
    "developer": "Red Candle Games",
    "description": "Nine Sols is a lore rich, hand-drawn 2D action-platformer featuring Sekiro-inspired deflection focused combat, immersive storytelling, and unique Taop...",
    "rating": 4.4,
    "reviewCount": 77,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4l2s.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 251,
    "igdbId": 124954,
    "title": "Crusader Kings III",
    "titleKo": "Crusader Kings III",
    "genre": [
      "RPG",
      "시뮬레이션",
      "전략"
    ],
    "platform": [
      "Xbox Series",
      "Linux",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2020,
    "developer": "Paradox Development Studio",
    "description": "Crusader Kings III is the newest generation in the medieval role-playing grand strategy game series Crusader Kings. Expand and improve your realm, whe...",
    "rating": 4.4,
    "reviewCount": 186,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co90uu.jpg",
    "tags": [
      "역사",
      "샌드박스",
      "전쟁",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 252,
    "igdbId": 159119,
    "title": "Dead Space",
    "titleKo": "Dead Space",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2023,
    "developer": "Motive Studios",
    "description": "The sci-fi survival-horror classic Dead Space returns, completely rebuilt from the ground up to offer a deeper, more immersive experience. This remake...",
    "rating": 4.4,
    "reviewCount": 213,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobkv5.jpg",
    "tags": [
      "액션",
      "SF",
      "공포",
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 253,
    "igdbId": 54701,
    "title": "Black Desert Mobile",
    "titleKo": "Black Desert Mobile",
    "genre": [
      "RPG",
      "액션"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Pearl Abyss",
    "description": "The critically-acclaimed MMO with players from over 150 countries around the world!\nExperience the amazing adventure in Black Desert on Mobile.",
    "rating": 4.3,
    "reviewCount": 6,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1sih.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "MMO"
    ]
  },
  {
    "id": 254,
    "igdbId": 74866,
    "title": "Star Wars: Force Arena",
    "titleKo": "Star Wars: Force Arena",
    "genre": [
      "실시간전략",
      "전략"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2017,
    "developer": "Netmarble Games",
    "description": "In Star Wars™: Force Arena you will lead a powerful team of iconic Star Wars™ characters, including new favorites from Rogue One™: A Star Wars™ Story,...",
    "rating": 4.3,
    "reviewCount": 6,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2rev.jpg",
    "tags": [
      "액션",
      "SF",
      "멀티플레이"
    ]
  },
  {
    "id": 255,
    "igdbId": 106817,
    "title": "Hollow Knight: The Grimm Troupe",
    "titleKo": "Hollow Knight: The Grimm Troupe",
    "genre": [
      "플랫포머",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Team Cherry",
    "description": "The Grimm Troupe is the second of the four free content pack for Hollow Knight, following Hidden Dreams on the 13th June, 2017. It was released on the...",
    "rating": 4.3,
    "reviewCount": 22,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co310v.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 256,
    "igdbId": 23733,
    "title": "Tunic",
    "titleKo": "Tunic",
    "genre": [
      "퍼즐",
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2022,
    "developer": "Andrew Shouldice",
    "description": "Tunic is an action adventure about a tiny fox in a big world. Explore the wilderness, discover spooky ruins, and fight terrible creatures from long ag...",
    "rating": 4.3,
    "reviewCount": 221,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/td1t8kb33gyo8mvhl2pc.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 257,
    "igdbId": 7386,
    "title": "The Talos Principle",
    "titleKo": "The Talos Principle",
    "genre": [
      "퍼즐",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "Mobile",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2014,
    "developer": "Croteam",
    "description": "The Talos Principle is a philosophical first-person puzzle game from Croteam, the creators of the legendary Serious Sam series, written by Tom Jubert ...",
    "rating": 4.3,
    "reviewCount": 455,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rb5.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 258,
    "igdbId": 325609,
    "title": "Dispatch",
    "titleKo": "Dispatch",
    "genre": [
      "포인트앤클릭",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch 2",
      "PC",
      "PS5",
      "Nintendo Switch"
    ],
    "releaseYear": 2025,
    "developer": "AdHoc Studio",
    "description": "Dispatch is a superhero workplace comedy where choices matter. Manage a dysfunctional team of misfit heroes and strategize who to send to emergencies ...",
    "rating": 4.3,
    "reviewCount": 195,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob5ql.jpg",
    "tags": [
      "액션",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 259,
    "igdbId": 103287,
    "title": "Cuphead: The Delicious Last Course",
    "titleKo": "Cuphead: The Delicious Last Course",
    "genre": [
      "슈팅",
      "플랫포머",
      "어드벤처",
      "인디",
      "아케이드"
    ],
    "platform": [
      "PS4",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2022,
    "developer": "Studio MDHR",
    "description": "In Cuphead: The Delicious Last Course, Cuphead and Mugman are joined by Ms. Chalice for a DLC add-on adventure on a brand new island! With new weapons...",
    "rating": 4.3,
    "reviewCount": 52,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co62al.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 260,
    "igdbId": 3102,
    "title": "Kerbal Space Program",
    "titleKo": "Kerbal Space Program",
    "genre": [
      "시뮬레이션",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "Wii U",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2015,
    "developer": "Squad",
    "description": "In Kerbal Space Program, take charge of the space program for the alien race known as the Kerbals. You have access to an array of parts to assemble fu...",
    "rating": 4.3,
    "reviewCount": 199,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co26n5.jpg",
    "tags": [
      "SF",
      "샌드박스",
      "교육",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 261,
    "igdbId": 152288,
    "title": "Immortality",
    "titleKo": "Immortality",
    "genre": [
      "포인트앤클릭",
      "시뮬레이션",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "Mobile",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2022,
    "developer": "Half Mermaid",
    "description": "Marissa Marcel was a film star. She made three movies. But none of the movies was ever released. And Marissa Marcel disappeared. The new game from Sam...",
    "rating": 4.3,
    "reviewCount": 55,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co55cl.jpg",
    "tags": [
      "공포",
      "스릴러",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 262,
    "igdbId": 37060,
    "title": "XCOM 2: War of the Chosen",
    "titleKo": "XCOM 2: War of the Chosen",
    "genre": [
      "시뮬레이션",
      "전략",
      "턴제전략"
    ],
    "platform": [
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "Firaxis Games",
    "description": "XCOM 2: War of the Chosen adds extensive new content in the fight against Advent when additional resistance factions form in order to eliminate the al...",
    "rating": 4.3,
    "reviewCount": 84,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co20un.jpg",
    "tags": [
      "SF",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 263,
    "igdbId": 23331,
    "title": "Rise of the Tomb Raider: 20 Year Celebration",
    "titleKo": "Rise of the Tomb Raider: 20 Year Celebration",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Google Stadia",
      "PS4",
      "Linux",
      "PlayStation VR",
      "PC",
      "Mac",
      "Xbox One"
    ],
    "releaseYear": 2016,
    "developer": "Crystal Dynamics",
    "description": "Rise of the Tomb Raider: 20 Year Celebration includes the critically acclaimed Rise of the Tomb Raider. With over 50 hours of gameplay and all-new con...",
    "rating": 4.3,
    "reviewCount": 110,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3ib1.jpg",
    "tags": [
      "액션",
      "서바이벌",
      "스텔스",
      "싱글플레이",
      "협동"
    ]
  },
  {
    "id": 264,
    "igdbId": 185258,
    "title": "ARC Raiders",
    "titleKo": "ARC Raiders",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Embark Studios",
    "description": "ARC Raiders is a multiplayer extraction adventure, set in a lethal future earth, ravaged by a mysterious mechanized threat known as ARC. Enlist as a R...",
    "rating": 4.3,
    "reviewCount": 234,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9rk1.jpg",
    "tags": [
      "액션",
      "SF",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 265,
    "igdbId": 6707,
    "title": "Tales from the Borderlands",
    "titleKo": "Tales from the Borderlands",
    "genre": [
      "포인트앤클릭",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "PS3",
      "PS4",
      "Mobile",
      "PC",
      "Mac",
      "Xbox 360",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2014,
    "developer": "Telltale Games",
    "description": "Tales from the Borderlands is a five part episodic game series. Set on the unforgiving world of Pandora after the events seen in Borderlands 2, this i...",
    "rating": 4.3,
    "reviewCount": 566,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co20tr.jpg",
    "tags": [
      "액션",
      "SF",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 266,
    "igdbId": 76253,
    "title": "Devil May Cry 5",
    "titleKo": "Devil May Cry 5",
    "genre": [
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2019,
    "developer": "Capcom Development Division 1",
    "description": "Devil May Cry 5 is a brand-new entry in the legendary over-the-top action series Devil May Cry. The game features three playable characters, each with...",
    "rating": 4.3,
    "reviewCount": 534,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rb4.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 267,
    "igdbId": 90101,
    "title": "Super Smash Bros. Ultimate",
    "titleKo": "Super Smash Bros. Ultimate",
    "genre": [
      "격투",
      "플랫포머"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Sora",
    "description": "Legendary game worlds and fighters collide in the ultimate showdown—a new entry in the Super Smash Bros. series for the Nintendo Switch system! New fi...",
    "rating": 4.3,
    "reviewCount": 927,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2255.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "파티",
      "싱글플레이"
    ]
  },
  {
    "id": 268,
    "igdbId": 119304,
    "title": "Spiritfarer",
    "titleKo": "Spiritfarer",
    "genre": [
      "플랫포머",
      "시뮬레이션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Google Stadia",
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Thunder Lotus",
    "description": "Spiritfarer is a cozy management game about dying. You play Stella, ferrymaster to the deceased, a Spiritfarer. Build a boat to explore the world, the...",
    "rating": 4.3,
    "reviewCount": 138,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2fe7.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 269,
    "igdbId": 36044,
    "title": "Finding Paradise",
    "titleKo": "Finding Paradise",
    "genre": [
      "포인트앤클릭",
      "퍼즐",
      "RPG",
      "어드벤처",
      "인디",
      "아케이드"
    ],
    "platform": [
      "Xbox Series",
      "Linux",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Freebird Games",
    "description": "A story-driven experience about two doctors traversing through a dying man's memories to artificially fulfill his last wish.",
    "rating": 4.3,
    "reviewCount": 89,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co24h6.jpg",
    "tags": [
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 270,
    "igdbId": 195517,
    "title": "Return to Monkey Island",
    "titleKo": "Return to Monkey Island",
    "genre": [
      "포인트앤클릭",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "Linux",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2022,
    "developer": "Terrible Toybox",
    "description": "Return to Monkey Island, the long-awaited follow-up to the legendary Secret of Monkey Island and Monkey Island 2: LeChuck's Revenge by Ron Gilbert's T...",
    "rating": 4.3,
    "reviewCount": 88,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co56kr.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 271,
    "igdbId": 165390,
    "title": "Blasphemous II",
    "titleKo": "Blasphemous II",
    "genre": [
      "플랫포머",
      "RPG",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "The Game Kitchen",
    "description": "The Penitent One awakens as Blasphemous 2 joins him once again in an endless struggle against The Miracle. Dive into a perilous new world filled with ...",
    "rating": 4.3,
    "reviewCount": 90,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6ej3.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 272,
    "igdbId": 26855,
    "title": "Dead Cells",
    "titleKo": "Dead Cells",
    "genre": [
      "플랫포머",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Motion Twin",
    "description": "Dead Cells is a rogue-lite, metroidvania inspired, action-platformer. You'll explore a sprawling, ever-changing castle... assuming you’re able to figh...",
    "rating": 4.3,
    "reviewCount": 613,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7jfv.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 273,
    "igdbId": 8288,
    "title": "The Banner Saga 2",
    "titleKo": "The Banner Saga 2",
    "genre": [
      "RPG",
      "시뮬레이션",
      "전략",
      "전술",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Mobile",
      "PC",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2016,
    "developer": "Stoic",
    "description": "The award winning and BAFTA nominated saga continues in The Banner Saga 2. Continue your journey soon after the climactic events of The Banner Saga. T...",
    "rating": 4.3,
    "reviewCount": 124,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co27ai.jpg",
    "tags": [
      "판타지",
      "역사",
      "싱글플레이"
    ]
  },
  {
    "id": 274,
    "igdbId": 37034,
    "title": "The Elder Scrolls V: Skyrim",
    "titleKo": "The Elder Scrolls V: Skyrim",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Bethesda Game Studios",
    "description": "Dragons, long lost to the passages of the Elder Scrolls, have returned and the future of Skyrim hangs in the balance. As Dragonborn, the prophesized h...",
    "rating": 4.3,
    "reviewCount": 62,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1ybo.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 275,
    "igdbId": 51800,
    "title": "Trine Enchanted Edition",
    "titleKo": "Trine Enchanted Edition",
    "genre": [
      "플랫포머",
      "퍼즐",
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "Linux",
      "PC",
      "Mac",
      "Wii U",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2014,
    "developer": "Frozenbyte",
    "description": "Trine Enchanted Edition is a fantasy action platformer with a fairytale-like atmosphere, following the journey of three heroes – a Wizard, a Knight an...",
    "rating": 4.3,
    "reviewCount": 59,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coards.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 276,
    "igdbId": 81085,
    "title": "Dark Souls: Remastered",
    "titleKo": "Dark Souls: Remastered",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "QLOC",
    "description": "Dark Souls Remastered is a remastered version of the original game Dark Souls. The updated version of the game features graphical enhancements, an exp...",
    "rating": 4.3,
    "reviewCount": 532,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobazz.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 277,
    "igdbId": 26673,
    "title": "Omori",
    "titleKo": "Omori",
    "genre": [
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "3DS",
      "PC",
      "Mac",
      "PlayStation Vita",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "OMOCAT",
    "description": "A turn-based surreal horror RPG in which a child traverses various mundane, quirky, humourous, mysterious and horrific lands with his friends in searc...",
    "rating": 4.3,
    "reviewCount": 171,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1xlp.jpg",
    "tags": [
      "판타지",
      "공포",
      "싱글플레이"
    ]
  },
  {
    "id": 278,
    "igdbId": 18150,
    "title": "Mortal Kombat XL",
    "titleKo": "Mortal Kombat XL",
    "genre": [
      "격투"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2016,
    "developer": "QLOC",
    "description": "Mortal Kombat XL is the complete edition of Mortal Kombat X. This includes all downloadable content characters from the two released Kombat Packs, alm...",
    "rating": 4.3,
    "reviewCount": 97,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co20md.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 279,
    "igdbId": 82090,
    "title": "Forza Horizon 4",
    "titleKo": "Forza Horizon 4",
    "genre": [
      "레이싱",
      "스포츠",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2018,
    "developer": "Playground Games",
    "description": "Dynamic seasons change everything at the world’s greatest automotive festival. Go it alone or team up with others to explore beautiful and historic Br...",
    "rating": 4.3,
    "reviewCount": 424,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2e1a.jpg",
    "tags": [
      "액션",
      "오픈월드",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 280,
    "igdbId": 186725,
    "title": "Vampire Survivors",
    "titleKo": "Vampire Survivors",
    "genre": [
      "RPG",
      "어드벤처",
      "인디",
      "아케이드"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Linux",
      "Mobile",
      "PC",
      "PS5",
      "Mac",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2022,
    "developer": "Poncle",
    "description": "Mow thousands of night creatures and survive until dawn! Vampire Survivors is a gothic horror casual game with rogue-lite elements, where your choices...",
    "rating": 4.3,
    "reviewCount": 344,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4bzv.jpg",
    "tags": [
      "액션",
      "판타지",
      "서바이벌",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 281,
    "igdbId": 122238,
    "title": "Xenoblade Chronicles: Definitive Edition",
    "titleKo": "Xenoblade Chronicles: Definitive Edition",
    "genre": [
      "실시간전략",
      "RPG"
    ],
    "platform": [
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Monolith Soft",
    "description": "Discover the origins of Shulk as he and his companions clash against a seemingly-unstoppable mechanical menace. Wield a future-seeing blade, chain tog...",
    "rating": 4.3,
    "reviewCount": 84,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob8r4.jpg",
    "tags": [
      "판타지",
      "SF",
      "오픈월드",
      "전쟁",
      "싱글플레이"
    ]
  },
  {
    "id": 282,
    "igdbId": 10962,
    "title": "Uncharted: The Nathan Drake Collection",
    "titleKo": "Uncharted: The Nathan Drake Collection",
    "genre": [
      "슈팅",
      "플랫포머",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2015,
    "developer": "Naughty Dog",
    "description": "Uncharted: The Nathan Drake Collection is a remastered compilation of the action-adventure shooter platform video games Drake's Fortune, Among Thieves...",
    "rating": 4.3,
    "reviewCount": 328,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1tps.jpg",
    "tags": [
      "액션",
      "역사",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 283,
    "igdbId": 204623,
    "title": "Pentiment",
    "titleKo": "Pentiment",
    "genre": [
      "퍼즐",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2022,
    "developer": "Obsidian Entertainment",
    "description": "A 16th-century narrative adventure set in Upper Bavaria, following Andreas Maler, a journeyman artist working in the bygone scriptorium of Kiersau Abb...",
    "rating": 4.3,
    "reviewCount": 100,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4v1e.jpg",
    "tags": [
      "역사",
      "미스터리",
      "싱글플레이"
    ]
  },
  {
    "id": 284,
    "igdbId": 317627,
    "title": "Ghost of Yotei",
    "titleKo": "Ghost of Yotei",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Sucker Punch Productions",
    "description": "The game takes place 300 years after Ghost of Tsushima. Set in the lands surrounding Mount Yōtei, a towering peak in the heart of Ezo, an area of Japa...",
    "rating": 4.3,
    "reviewCount": 80,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9coo.jpg",
    "tags": [
      "액션",
      "역사",
      "스텔스",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 285,
    "igdbId": 19539,
    "title": "Forza Horizon 3",
    "titleKo": "Forza Horizon 3",
    "genre": [
      "레이싱"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2016,
    "developer": "Playground Games",
    "description": "You’re in charge of the Horizon Festival. Customize everything, hire and fire your friends, and explore Australia in over 350 of the world’s greatest ...",
    "rating": 4.3,
    "reviewCount": 212,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2e25.jpg",
    "tags": [
      "오픈월드",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 286,
    "igdbId": 131890,
    "title": "Sea of Stars",
    "titleKo": "Sea of Stars",
    "genre": [
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "Mobile",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2023,
    "developer": "Sabotage",
    "description": "Sea of Stars is a turn-based RPG inspired by the classics. Promising the Sabotage touch in every system, Sea of Stars aims to modernize the classic RP...",
    "rating": 4.3,
    "reviewCount": 133,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co215b.jpg",
    "tags": [
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 287,
    "igdbId": 8456,
    "title": "Legend of Grimrock 2",
    "titleKo": "Legend of Grimrock 2",
    "genre": [
      "퍼즐",
      "RPG",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mac"
    ],
    "releaseYear": 2014,
    "developer": "Almost Human Ltd.",
    "description": "Legend of Grimrock 2 is a dungeon crawling role playing game with a modern execution but an oldschool heart.\n\nPowers of perception and logic are more ...",
    "rating": 4.3,
    "reviewCount": 51,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co49em.jpg",
    "tags": [
      "판타지",
      "서바이벌",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 288,
    "igdbId": 25343,
    "title": "Zero Escape: The Nonary Games",
    "titleKo": "Zero Escape: The Nonary Games",
    "genre": [
      "퍼즐",
      "어드벤처",
      "비주얼노벨"
    ],
    "platform": [
      "PS4",
      "PC",
      "PlayStation Vita",
      "Xbox One"
    ],
    "releaseYear": 2017,
    "developer": "Spike Chunsoft",
    "description": "Zero welcomes you to take part in both the Nonary Game and the Nonary Game: Ambidex Edition as the award-winning escape-the-room visual novels Nine Ho...",
    "rating": 4.3,
    "reviewCount": 83,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co86n7.jpg",
    "tags": [
      "SF",
      "공포",
      "스릴러",
      "서바이벌",
      "미스터리"
    ]
  },
  {
    "id": 289,
    "igdbId": 27117,
    "title": "Into the Breach",
    "titleKo": "Into the Breach",
    "genre": [
      "퍼즐",
      "RPG",
      "시뮬레이션",
      "전략",
      "턴제전략",
      "인디"
    ],
    "platform": [
      "Google Stadia",
      "Linux",
      "Mobile",
      "PC",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Subset Games",
    "description": "The remnants of human civilization are threatened by gigantic creatures breeding beneath the earth. You must control powerful mechs from the future to...",
    "rating": 4.3,
    "reviewCount": 272,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2gjp.jpg",
    "tags": [
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 290,
    "igdbId": 7351,
    "title": "Doom",
    "titleKo": "Doom",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2016,
    "developer": "id Software",
    "description": "Developed by id software, the studio that pioneered the first-person shooter genre and created multiplayer Deathmatch, Doom returns as a brutally fun ...",
    "rating": 4.3,
    "reviewCount": 1863,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1nc7.jpg",
    "tags": [
      "액션",
      "SF",
      "공포",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 291,
    "igdbId": 133887,
    "title": "Tony Hawk's Pro Skater 1+2",
    "titleKo": "Tony Hawk's Pro Skater 1+2",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2020,
    "developer": "Vicarious Visions",
    "description": "Play the fully-remastered Tony Hawk's Pro Skater & Tony Hawk's Pro Skater 2 games in one epic collection, rebuilt from the ground up in incredible HD....",
    "rating": 4.3,
    "reviewCount": 128,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co25u7.jpg",
    "tags": [
      "액션",
      "샌드박스",
      "싱글플레이",
      "멀티플레이",
      "스플릿스크린"
    ]
  },
  {
    "id": 292,
    "igdbId": 11593,
    "title": "World of Warcraft: Legion",
    "titleKo": "World of Warcraft: Legion",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 2016,
    "developer": "Blizzard Entertainment",
    "description": "World of Warcraft: Legion ushers in an era of unprecedented conflict for the Alliance and the Horde as the Burning Legion’s crusade against creation e...",
    "rating": 4.3,
    "reviewCount": 156,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3gl3.jpg",
    "tags": [
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 293,
    "igdbId": 8862,
    "title": "Guacamelee! Super Turbo Championship Edition",
    "titleKo": "Guacamelee! Super Turbo Championship Edition",
    "genre": [
      "격투",
      "플랫포머",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "PC",
      "Wii U",
      "Xbox 360",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2014,
    "developer": "Drinkbox Studios",
    "description": "Guacamelee! STCE is an enhanced version of Guacamelee! Gold Edition that adds in two huge new levels, an explosive new ‘Intenso’ power mode, 4-player ...",
    "rating": 4.2,
    "reviewCount": 130,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob233.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 294,
    "igdbId": 325605,
    "title": "Game of Thrones: Kingsroad",
    "titleKo": "Game of Thrones: Kingsroad",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2025,
    "developer": "Netmarble Neo",
    "description": "Enter the world of the HBO hit series, Game of Thrones.\nExperience an open-world action RPG with an original story found only in Game of Thrones: King...",
    "rating": 4.1,
    "reviewCount": 18,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9mg4.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 295,
    "igdbId": 106818,
    "title": "Hollow Knight: Hidden Dreams",
    "titleKo": "Hollow Knight: Hidden Dreams",
    "genre": [],
    "platform": [
      "Linux",
      "PC",
      "Mac",
      "Nintendo Switch"
    ],
    "releaseYear": 2017,
    "developer": "Team Cherry",
    "description": "Hidden Dreams is the first of four free content packs for Hollow Knight.",
    "rating": 4.1,
    "reviewCount": 24,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co310u.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 296,
    "igdbId": 4838,
    "title": "Guacamelee!",
    "titleKo": "Guacamelee!",
    "genre": [
      "플랫포머",
      "퍼즐",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS3",
      "Linux",
      "PC",
      "Mac",
      "PlayStation Vita"
    ],
    "releaseYear": 2013,
    "developer": "Drinkbox Studios",
    "description": "\"Guacamelee! is a Metroid-vania style action-platformer set in a magical Mexican inspired world.\n\nThe game draws its inspiration from traditional Mexi...",
    "rating": 4.1,
    "reviewCount": 197,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2g6i.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이",
      "협동"
    ]
  },
  {
    "id": 297,
    "igdbId": 5893,
    "title": "Tales from Space: Mutant Blobs Attack",
    "titleKo": "Tales from Space: Mutant Blobs Attack",
    "genre": [
      "플랫포머",
      "퍼즐",
      "인디"
    ],
    "platform": [
      "PS3",
      "Linux",
      "PC",
      "Mac",
      "PlayStation Vita",
      "Xbox 360",
      "Nintendo Switch"
    ],
    "releaseYear": 2012,
    "developer": "Drinkbox Studios",
    "description": "Tales from Space: Mutant Blobs Attack is a sci-fi puzzle-platformer of cataclysmic proportions. You're a Blob of alien origin with mutant powers and a...",
    "rating": 4.1,
    "reviewCount": 20,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rk0.jpg",
    "tags": [
      "액션",
      "SF",
      "코미디",
      "싱글플레이"
    ]
  },
  {
    "id": 298,
    "igdbId": 75234,
    "title": "Guacamelee! 2",
    "titleKo": "Guacamelee! 2",
    "genre": [
      "격투",
      "플랫포머",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2018,
    "developer": "Drinkbox Studios",
    "description": "Seven years after defeating Carlos Calaca, Juan Aguacate is forced to don his luchador mask again to face a new threat - this time to the very fabric ...",
    "rating": 4.1,
    "reviewCount": 101,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob232.jpg",
    "tags": [
      "액션",
      "판타지",
      "코미디",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 299,
    "igdbId": 145089,
    "title": "Nobody Saves the World",
    "titleKo": "Nobody Saves the World",
    "genre": [
      "RPG",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One",
      "Nintendo Switch"
    ],
    "releaseYear": 2022,
    "developer": "Drinkbox Studios",
    "description": "Nobody Saves the World is an action role-playing game played from a top-down perspective. The game can be played solo or in a cooperative multiplayer ...",
    "rating": 4.1,
    "reviewCount": 72,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2wcz.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 300,
    "igdbId": 74792,
    "title": "After the End: Forsaken Destiny",
    "titleKo": "After the End: Forsaken Destiny",
    "genre": [
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2017,
    "developer": "Nexon M Inc.",
    "description": "Get ready to flex your mental muscles and be wow’ed in After The End: Forsaken Destiny.\n\nSolve stunning 3d puzzles of ever-increasing difficulty; disc...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/qrn81jbqmd6oabufijcv.jpg",
    "tags": [
      "판타지"
    ]
  },
  {
    "id": 301,
    "igdbId": 76823,
    "title": "Counter-Strike Online 2",
    "titleKo": "Counter-Strike Online 2",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2013,
    "developer": "Nexon Korea",
    "description": "Counter-Strike Online 2 is the sequel to Counter-Strike Online. Licensed by Valve Software to Nexon Corporation, it is officially released since 2013 ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co79u2.jpg",
    "tags": [
      "멀티플레이"
    ]
  },
  {
    "id": 302,
    "igdbId": 91272,
    "title": "Crazyracing Kartrider",
    "titleKo": "Crazyracing Kartrider",
    "genre": [
      "레이싱",
      "아케이드"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2004,
    "developer": "Nexon",
    "description": "Crazyracing Kartrider is an online multiplayer racing game serviced by NEXON. KartRider not only features fictitious fantasy vehicles but also branded...",
    "rating": 4,
    "reviewCount": 10,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4byk.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 303,
    "igdbId": 114013,
    "title": "AxE: Alliance vs Empire",
    "titleKo": "AxE: Alliance vs Empire",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Nexon Korea",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2x8z.jpg",
    "tags": [
      "액션",
      "MMO"
    ]
  },
  {
    "id": 304,
    "igdbId": 121225,
    "title": "Romance of the Three Kingdoms: The Legend of CaoCao",
    "titleKo": "Romance of the Three Kingdoms: The Legend of CaoCao",
    "genre": [
      "RPG",
      "시뮬레이션",
      "전략"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2016,
    "developer": "Nexon Korea",
    "description": "Romance of the Three Kingdoms: The Legend of CaoCao features unique pixel art graphics and retro aesthetics that capture the essence of the original s...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co65no.jpg",
    "tags": [
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 305,
    "igdbId": 177631,
    "title": "Project Mod",
    "titleKo": "Project Mod",
    "genre": [
      "플랫포머",
      "시뮬레이션"
    ],
    "platform": [
      "PC",
      "Mac",
      "Legacy Mobile Device"
    ],
    "releaseYear": 2024,
    "developer": "Nexon Korea",
    "description": "Welcome to PROJECT MOD (tentative title), a sandbox platform where anyone can freely create content! Built with MapleStory IP, Project MOD provides si...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co40pr.jpg",
    "tags": [
      "액션",
      "샌드박스",
      "오픈월드",
      "MMO"
    ]
  },
  {
    "id": 306,
    "igdbId": 182414,
    "title": "Veiled Experts",
    "titleKo": "Veiled Experts",
    "genre": [
      "슈팅",
      "전략",
      "전술"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Nexon Games",
    "description": "Free-to-Play 5v5 tactical shooter where agent's unique Lepton skills meet action- packed gun mechanics. Available on Steam!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co756k.jpg",
    "tags": [
      "액션",
      "멀티플레이",
      "협동",
      "MMO"
    ]
  },
  {
    "id": 307,
    "igdbId": 186378,
    "title": "CrazyRacing AirRider",
    "titleKo": "CrazyRacing AirRider",
    "genre": [
      "레이싱",
      "아케이드"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2009,
    "developer": "Nexon Korea",
    "description": "Nexon's AirRider was an airplane racing game actively developed for 3 months in 2009. It closed in 2012 due to a lack of players.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4bk1.jpg",
    "tags": [
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 308,
    "igdbId": 186711,
    "title": "Kartrider Rush",
    "titleKo": "Kartrider Rush",
    "genre": [
      "레이싱"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2011,
    "developer": "Nexon Korea",
    "description": "The first Kartrider mobile game that came before the Rush+ (2020) release. It was only released for IOS.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4byd.jpg",
    "tags": []
  },
  {
    "id": 309,
    "igdbId": 188381,
    "title": "Wars of Prasia",
    "titleKo": "Wars of Prasia",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Nexon Korea",
    "description": "Wars of Prasia is a large scale real-time PvPvE game focused on siege warfare for control over territory and resources.\n\nThe game started development ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5y1r.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "전쟁",
      "MMO"
    ]
  },
  {
    "id": 310,
    "igdbId": 193871,
    "title": "Hit 2",
    "titleKo": "Hit 2",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2022,
    "developer": "Nexon Games",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co56dh.jpg",
    "tags": [
      "액션",
      "판타지"
    ]
  },
  {
    "id": 311,
    "igdbId": 285381,
    "title": "Dynasty Warriors M",
    "titleKo": "Dynasty Warriors M",
    "genre": [
      "액션"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2023,
    "developer": "NeoBards Entertainment",
    "description": "Restore peace to China by conquering other rivaling factions through multiple officers and figures from the Three Kingdoms era.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7qca.jpg",
    "tags": [
      "액션",
      "역사",
      "싱글플레이"
    ]
  },
  {
    "id": 312,
    "igdbId": 289155,
    "title": "Vindictus: Defying Fate",
    "titleKo": "Vindictus: Defying Fate",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Nexon Korea",
    "description": "is a new high-speed fantasy action-RPG inspired by Celtic mythology.\nJump into the fast-paced medieval fantasy adventure that combines exciting combat...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9oq3.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 313,
    "igdbId": 335033,
    "title": "The First Descendant: Season 2",
    "titleKo": "The First Descendant: Season 2",
    "genre": [
      "슈팅",
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PC",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2025,
    "developer": "Nexon Games",
    "description": "The First Descendant Releases Season 2 Episode 2 Update ‘Beyond The Void’\n\nAs Season 2's story expands, Descendants embark on missions in the newly in...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9j20.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 314,
    "igdbId": 347660,
    "title": "The First Descendant: Breakthrough",
    "titleKo": "The First Descendant: Breakthrough",
    "genre": [
      "슈팅",
      "RPG"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Nexon Games",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa96g.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 315,
    "igdbId": 366242,
    "title": "Sudden Attack Zero Point",
    "titleKo": "Sudden Attack Zero Point",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Nexon Games",
    "description": "Sudden Attack has been cherished for 20 years. Now, an endless journey begins. With its signature fast-paced combat and strategic gameplay rooted in c...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coafg4.jpg",
    "tags": [
      "액션",
      "멀티플레이"
    ]
  },
  {
    "id": 316,
    "igdbId": 19841,
    "title": "Aion: Ascension",
    "titleKo": "Aion: Ascension",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2011,
    "developer": "NCSOFT",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4i4p.jpg",
    "tags": [
      "MMO"
    ]
  },
  {
    "id": 317,
    "igdbId": 69007,
    "title": "Aion: Legions of War",
    "titleKo": "Aion: Legions of War",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "NCSOFT",
    "description": "Intense combat awaits with a vast arsenal of heroes, limitless tactical combos, special abilities, and equipment. Utilize your forces to develop the u...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1ir1.jpg",
    "tags": [
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 318,
    "igdbId": 77809,
    "title": "Exteel",
    "titleKo": "Exteel",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2007,
    "developer": "NCSOFT",
    "description": "Exteel is a (Now cancelled) free-to-play online game centering on mech-on-mech combat between players.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6jvs.jpg",
    "tags": [
      "액션",
      "SF",
      "멀티플레이"
    ]
  },
  {
    "id": 319,
    "igdbId": 78247,
    "title": "Lineage: The Blood Pledge",
    "titleKo": "Lineage: The Blood Pledge",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 1998,
    "developer": "NCSOFT",
    "description": "In this online RPG of Korean origin, the player can explore the medieval world of Lineage as one of the four available character classes: elf, knight,...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co20xu.jpg",
    "tags": [
      "액션",
      "판타지",
      "멀티플레이"
    ]
  },
  {
    "id": 320,
    "igdbId": 98188,
    "title": "Pangya M",
    "titleKo": "Pangya M",
    "genre": [
      "스포츠",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "NCSOFT",
    "description": "A redevelopment version of PangYa Mobile. Planned to release as a cross-platform game between the mobile version and PC version in NCSoft Purple platf...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co69sr.jpg",
    "tags": [
      "액션",
      "판타지",
      "멀티플레이"
    ]
  },
  {
    "id": 321,
    "igdbId": 109600,
    "title": "Lineage II Classic",
    "titleKo": "Lineage II Classic",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2018,
    "developer": "NCSOFT",
    "description": "Enter the classic world of Lineage II and rediscover the magic of how it all began.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/tzdptpt6lyzpazynbie6.jpg",
    "tags": [
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 322,
    "igdbId": 117296,
    "title": "Lineage 2M",
    "titleKo": "Lineage 2M",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "NCSOFT",
    "description": "Are you a player or a conquerer? Test your might and mettle in a wartorn world that spans across two epic continents. The popular Lineage2 franchise c...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2sd1.jpg",
    "tags": [
      "판타지",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 323,
    "igdbId": 145841,
    "title": "Blade & Soul 2",
    "titleKo": "Blade & Soul 2",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2021,
    "developer": "NCSOFT",
    "description": "Blade and Soul 2 is the sequel to the fantasy martial-arts MMORPG, continuing fast-paced, real-time combat from the first game. Developed by NCSoft fo...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coauzh.jpg",
    "tags": [
      "액션"
    ]
  },
  {
    "id": 324,
    "igdbId": 203771,
    "title": "Project M",
    "titleKo": "Project M",
    "genre": [
      "슈팅",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "NCSOFT",
    "description": "Project M is an interactive movie style game with branching paths based on quick time events, choices made during gameplay or in cutscenes and items c...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co73wv.jpg",
    "tags": [
      "액션",
      "SF",
      "스릴러",
      "싱글플레이"
    ]
  },
  {
    "id": 325,
    "igdbId": 214966,
    "title": "Aion Classic",
    "titleKo": "Aion Classic",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2021,
    "developer": "NCSOFT",
    "description": "Aion Classic is a free-to-play return to the original Aion service that began in 2009. It is a massively multiplayer online role-playing game (MMORPG)...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co55bl.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 326,
    "igdbId": 239400,
    "title": "Battle Crush",
    "titleKo": "Battle Crush",
    "genre": [
      "격투",
      "플랫포머"
    ],
    "platform": [
      "Mobile",
      "PC",
      "Nintendo Switch"
    ],
    "releaseYear": 2024,
    "developer": "NCSOFT",
    "description": "The beginning of an explosive action brawl! Battle Crush is an action-packed game with simple controls and intense battles. Smash your enemies with sp...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8du6.jpg",
    "tags": [
      "액션",
      "서바이벌",
      "싱글플레이",
      "멀티플레이",
      "배틀로얄"
    ]
  },
  {
    "id": 327,
    "igdbId": 347649,
    "title": "Blade & Soul Heroes",
    "titleKo": "Blade & Soul Heroes",
    "genre": [
      "전략",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2025,
    "developer": "NCSOFT",
    "description": "This thrilling free-to-play Collectible Action MMORPG offers the duality of turn-based strategy & real-time action. Experience exciting cross-platform...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9xgv.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "협동",
      "MMO"
    ]
  },
  {
    "id": 328,
    "igdbId": 377555,
    "title": "Horizon Steel Frontiers",
    "titleKo": "Horizon Steel Frontiers",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "NCSOFT",
    "description": "The first MMORPG in the Horizon universe. A desperate adventure for survival in a world full of numerous threats.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coau96.jpg",
    "tags": [
      "액션",
      "SF",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 329,
    "igdbId": 85740,
    "title": "CrossFire HD",
    "titleKo": "CrossFire HD",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2021,
    "developer": "Smilegate",
    "description": "CrossFire, developed by Smilegate, is one of the world’s most popular online first-person shooters, where players wage war between the rival Global Ri...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1im3.jpg",
    "tags": [
      "액션",
      "전쟁",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 330,
    "igdbId": 89254,
    "title": "Marvel End Time Arena",
    "titleKo": "Marvel End Time Arena",
    "genre": [
      "전략"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2018,
    "developer": "Smilegate Entertainment",
    "description": "Marvel End Time Arena was a free-to-play multiplayer online battle arena (MOBA) game developed by Smilegate. It featured Marvel superheroes and villai...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co485h.jpg",
    "tags": [
      "액션",
      "멀티플레이",
      "협동",
      "MMO"
    ]
  },
  {
    "id": 331,
    "igdbId": 195452,
    "title": "Magical Atelier",
    "titleKo": "Magical Atelier",
    "genre": [],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2020,
    "developer": "Smilegate Megaport",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4lr5.jpg",
    "tags": []
  },
  {
    "id": 332,
    "igdbId": 221392,
    "title": "CrossfireX: Operation Spectre",
    "titleKo": "CrossfireX: Operation Spectre",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "Xbox Series",
      "Xbox One"
    ],
    "releaseYear": 2022,
    "developer": "Smilegate Entertainment",
    "description": "Witness the aftermath of Operation Catalyst firsthand in the second part of the CrossfireX single player campaign, developed in partnership with Remed...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5h64.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 333,
    "igdbId": 387722,
    "title": "Party Pop Bubblyz",
    "titleKo": "Party Pop Bubblyz",
    "genre": [
      "플랫포머",
      "레이싱",
      "인디"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2026,
    "developer": "Smilegate",
    "description": "Jump into the Ultimate Penguin Party!\nBreak the ice and have fun at the Park! Join the 20-player party to be the star!\nExplosive Fun in Just 10 Minute...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobdyr.jpg",
    "tags": [
      "액션",
      "코미디",
      "파티",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 334,
    "igdbId": 125632,
    "title": "Plan 8",
    "titleKo": "Plan 8",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PS4",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2024,
    "developer": "Pearl Abyss",
    "description": "I don't know where I am or why the pistol feels so familiar in my hand. But the note in my pocket tells me what to do next.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co53un.jpg",
    "tags": [
      "오픈월드",
      "MMO"
    ]
  },
  {
    "id": 335,
    "igdbId": 125633,
    "title": "Crimson Desert",
    "titleKo": "Crimson Desert",
    "genre": [
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5",
      "Mac"
    ],
    "releaseYear": 2026,
    "developer": "Pearl Abyss",
    "description": "Crimson Desert is an open-world action-adventure game set in the beautiful yet brutal continent of Pywel. Embark on a journey as the Greymane Kliff an...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaqai.jpg",
    "tags": [
      "액션",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 336,
    "igdbId": 139914,
    "title": "Black Desert Online: Prestige Edition",
    "titleKo": "Black Desert Online: Prestige Edition",
    "genre": [
      "RPG",
      "시뮬레이션",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PS4",
      "PS5",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "Pearl Abyss",
    "description": "Black Desert is a revolutionary MMORPG that delivers intense, fast-paced combat, life activities, and an expansive open world. Made with Pearl Abyss’ ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2kwk.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "샌드박스",
      "멀티플레이"
    ]
  },
  {
    "id": 337,
    "igdbId": 150142,
    "title": "Black Desert: Traveler Edition",
    "titleKo": "Black Desert: Traveler Edition",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PS4",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "Pearl Abyss",
    "description": "Black Desert: Traveler Edition includes the following:\n- Black Desert (Full Game)\n- Traveler Edition Item Pack: Value Pack (30 Days), Pearl Box – 1,00...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7292.jpg",
    "tags": [
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 338,
    "igdbId": 196849,
    "title": "Game for Peace",
    "titleKo": "Game for Peace",
    "genre": [
      "슈팅",
      "전략"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Krafton",
    "description": "Game for Peace is the official Chinese version of PUBG Mobile that offers the most intense multiplayer battles on your mobile phone. Join the battle, ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4nom.jpg",
    "tags": [
      "서바이벌",
      "파티",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 339,
    "igdbId": 237447,
    "title": "The Bird That Drinks Tears",
    "titleKo": "The Bird That Drinks Tears",
    "genre": [
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Krafton Montréal Studio",
    "description": "The Bird That Drinks Tears us is an action adventure game based on the novel series. The Bird That Drinks Tears, the best-selling series by Korean aut...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co832q.jpg",
    "tags": [
      "액션"
    ]
  },
  {
    "id": 340,
    "igdbId": 360274,
    "title": "Inzoi: Island Getaway",
    "titleKo": "Inzoi: Island Getaway",
    "genre": [
      "시뮬레이션",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "Mac"
    ],
    "releaseYear": 2025,
    "developer": "Krafton",
    "description": "inZOI: Island Getaway is inZOI's first official DLC. Swim and snorkel in Cahaya's crystal-clear waters, where vibrant coral reefs, sea turtles, and do...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coac2p.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 341,
    "igdbId": 389432,
    "title": "Project Windless",
    "titleKo": "Project Windless",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "Krafton Montréal Studio",
    "description": "Project Windless is a single-player open-world action RPG set in the universe of the acclaimed Korean fantasy novel series The Bird That Drinks Tears....",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobigr.jpg",
    "tags": [
      "액션",
      "오픈월드",
      "싱글플레이"
    ]
  },
  {
    "id": 342,
    "igdbId": 57551,
    "title": "Travelling Millionaire",
    "titleKo": "Travelling Millionaire",
    "genre": [
      "카드/보드게임"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2015,
    "developer": "NETMARBLE EMEA",
    "description": "Travelling Millionaire is an online mobile strategy game that you roll your dice and build the most beautiful cities, famous houses and landmarks of t...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2sh4.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 343,
    "igdbId": 98240,
    "title": "Disney Magical Dice: The Enchanted Board Game",
    "titleKo": "Disney Magical Dice: The Enchanted Board Game",
    "genre": [],
    "platform": [
      "Legacy Mobile Device"
    ],
    "releaseYear": 2016,
    "developer": "Netmarble Games",
    "description": "The most wondrous board game is now ready to be played on your PC and Mac. Play Disney Magical Dice: The Enchanted Board Game on your computer to expe...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1w76.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 344,
    "igdbId": 117283,
    "title": "Tera Origin",
    "titleKo": "Tera Origin",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Netmarble Games",
    "description": "An action RPG based on the Tera MMO being developed by Netmarble for iOS and Android.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1kkb.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 345,
    "igdbId": 119235,
    "title": "BTS World",
    "titleKo": "BTS World",
    "genre": [
      "시뮬레이션"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Netmarble Games",
    "description": "The world turns upside down the moment you grab the ticket. When you open your eyes, you’re somewhere unfamiliar, back in the year 2012. Wait, you’re ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1m3g.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 346,
    "igdbId": 125270,
    "title": "Magic: ManaStrike",
    "titleKo": "Magic: ManaStrike",
    "genre": [
      "실시간전략",
      "전략"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2020,
    "developer": "Netmarble Games",
    "description": "Magic: The Gathering meets a fast-paced, real-time strategy game! Forge your own strategy in Magic: ManaStrike today!\n\nMagic: ManaStrike is a new batt...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1svs.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 347,
    "igdbId": 131743,
    "title": "Marvel Future Revolution",
    "titleKo": "Marvel Future Revolution",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2021,
    "developer": "Netmarble Games",
    "description": "Marvel Future Revolution is Marvel’s first Open World RPG mobile game, featuring an original storyline with fan-favorite Marvel Super Heroes and Super...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3dk9.jpg",
    "tags": [
      "액션",
      "오픈월드",
      "멀티플레이",
      "협동",
      "MMO"
    ]
  },
  {
    "id": 348,
    "igdbId": 165074,
    "title": "MaguMagu Pro",
    "titleKo": "MaguMagu Pro",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Netmarble Games",
    "description": "A baseball game that allows you to easily enjoy the hitting feeling! With super-exquisite 3D graphics and an absolutely smooth feel, meet friends anyt...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3knm.jpg",
    "tags": []
  },
  {
    "id": 349,
    "igdbId": 193861,
    "title": "Meta World: My City",
    "titleKo": "Meta World: My City",
    "genre": [
      "시뮬레이션",
      "아케이드",
      "카드/보드게임"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2023,
    "developer": "Netmarble Games",
    "description": "Welcome to Meta World: My City, the sequel to Let's Get Rich,\nenjoyed by over 200 million players around the world!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6efq.jpg",
    "tags": []
  },
  {
    "id": 350,
    "igdbId": 194143,
    "title": "The Seven Deadly Sins: Origin",
    "titleKo": "The Seven Deadly Sins: Origin",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC",
      "PS5"
    ],
    "releaseYear": 2026,
    "developer": "Netmarble F&C",
    "description": "The Seven Deadly Sins: Origin is an open-world action RPG set in the universe of The Seven Deadly Sins. Step into the role of Prince Tristan of Liones...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobi46.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 351,
    "igdbId": 194152,
    "title": "Golden Bros",
    "titleKo": "Golden Bros",
    "genre": [
      "액션"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2022,
    "developer": "Netmarble F&C",
    "description": "Golden Bros is a 3v3 real-time PVP Battle Royale, with fast and easy gameplay. Built on the Unreal engine with over 2 years of development, GOLDEN BRO...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6371.jpg",
    "tags": [
      "액션",
      "멀티플레이"
    ]
  },
  {
    "id": 352,
    "igdbId": 225887,
    "title": "The King of Fighters Arena",
    "titleKo": "The King of Fighters Arena",
    "genre": [
      "격투",
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2022,
    "developer": "Netmarble Games",
    "description": "Enjoy the action of KOF anywhere, anytime!\nEnter KOF Arena and become the strongest fighter in the world in the newest installment of the greatest fig...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5s8j.jpg",
    "tags": [
      "액션",
      "멀티플레이"
    ]
  },
  {
    "id": 353,
    "igdbId": 348759,
    "title": "Quickboy",
    "titleKo": "Quickboy",
    "genre": [
      "플랫포머"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2015,
    "developer": "Netmarble Games",
    "description": "In the not so distant future the world is filled with zombies and most of humanity is too scared to step outside. However, an elite, but jovial mail d...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9yeh.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 354,
    "igdbId": 349302,
    "title": "Solo Leveling: Arise Overdrive",
    "titleKo": "Solo Leveling: Arise Overdrive",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "Netmarble Neo",
    "description": "The Solo Leveling webtoon is now an action RPG!\nLive the epic journey of E-Rank hunter Sung Jinwoo on his way to becoming the Monarch of Shadows!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coakb8.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 355,
    "igdbId": 364175,
    "title": "Project Evilbane",
    "titleKo": "Project Evilbane",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Xbox Series",
      "PC"
    ],
    "releaseYear": 2026,
    "developer": "Netmarble Monster",
    "description": "Project Evilbane is a dynamic and action-packed strategy-based experience that you can tackle solo or with friends. Switch freely between ranged and m...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coajow.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 356,
    "igdbId": 38741,
    "title": "Inotia 4: Assassin of Berkel",
    "titleKo": "Inotia 4: Assassin of Berkel",
    "genre": [
      "RPG",
      "턴제전략",
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2012,
    "developer": "Com2uS",
    "description": "Which side will you choose when the two forces rise again?\nInotia saga brought to the next level! 《Inotia 4》\n\nStride along with Kiyan, the Shadow Trib...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4k72.jpg",
    "tags": [
      "액션"
    ]
  },
  {
    "id": 357,
    "igdbId": 39178,
    "title": "Spirit Stones",
    "titleKo": "Spirit Stones",
    "genre": [
      "퍼즐",
      "턴제전략",
      "카드/보드게임"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2013,
    "developer": "Com2uS",
    "description": "Spirit Stones combines a match puzzle game with card collecting.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob64s.jpg",
    "tags": []
  },
  {
    "id": 358,
    "igdbId": 39270,
    "title": "Golf Star",
    "titleKo": "Golf Star",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2013,
    "developer": "Com2uS",
    "description": "Introducing Golf Star, the greatest golf game you’ll ever play, featuring realistic graphics, golfing techniques mastered by the pros, and a simulatio...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a4h.jpg",
    "tags": [
      "멀티플레이"
    ]
  },
  {
    "id": 359,
    "igdbId": 56140,
    "title": "Dungeon Link",
    "titleKo": "Dungeon Link",
    "genre": [
      "퍼즐"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2015,
    "developer": "Com2uS",
    "description": "Dungeon Link is a Tactic RPG game of an unique style for mobile. The goal is to free the region of Kanterbury from the evils, and the scenario is goin...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7pt2.jpg",
    "tags": []
  },
  {
    "id": 360,
    "igdbId": 57364,
    "title": "MLB 9 Innings 16",
    "titleKo": "MLB 9 Innings 16",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2016,
    "developer": "Com2uS",
    "description": "Batter up for MLB 9 Innings 16!\n- Roster update to the 2015-16 MLB Season!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8acx.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 361,
    "igdbId": 57926,
    "title": "The World of Magic: IMO",
    "titleKo": "The World of Magic: IMO",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2011,
    "developer": "Com2uS",
    "description": "The World's First MMORPG on Smartphones\nTWOM: The World of Magic, a magical world in the palm of your hand! Imagine whatever you want and enjoy!\nWe in...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7q5q.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 362,
    "igdbId": 60597,
    "title": "Soccer Spirits",
    "titleKo": "Soccer Spirits",
    "genre": [
      "스포츠",
      "턴제전략",
      "카드/보드게임"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2014,
    "developer": "Com2uS",
    "description": "Soccer Spirits is an iOS/Android sports card game run by Com2us and developed by BigBall Co. Ltd.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2rct.jpg",
    "tags": []
  },
  {
    "id": 363,
    "igdbId": 66310,
    "title": "Action Hero 3D: Wild Dog",
    "titleKo": "Action Hero 3D: Wild Dog",
    "genre": [
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Zeebo",
      "Legacy Mobile Device"
    ],
    "releaseYear": 2006,
    "developer": "Com2uS",
    "description": "Action Hero 3D: Wild Dog is a beat 'em up game made for mobile devices and the Zeebo. It features 206 stages with 26 bosses challenging you with letha...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5rhi.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 364,
    "igdbId": 96267,
    "title": "MLB 9 Innings 18",
    "titleKo": "MLB 9 Innings 18",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2018,
    "developer": "Com2uS",
    "description": "\"MLB 9 Innings 18 is the newest iteration of the 9 Innings series, featuring all 30 MLB teams and rosters.\nCollect your favorite players and put them ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8ad3.jpg",
    "tags": [
      "논픽션",
      "싱글플레이"
    ]
  },
  {
    "id": 365,
    "igdbId": 112193,
    "title": "Skylanders: Ring of Heroes",
    "titleKo": "Skylanders: Ring of Heroes",
    "genre": [
      "RPG",
      "턴제전략"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Com2uS",
    "description": "Assemble a team of heroes, level them up, gear them up and go on adventures to defeat monsters, clean dungeons and claim treasures.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1yss.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 366,
    "igdbId": 125832,
    "title": "Elune",
    "titleKo": "Elune",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Com2uS",
    "description": "The world of multiple dimensions is in danger. The Elunes, with their strong sense of justice, set off on their quest across seven different dimension...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2q1m.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 367,
    "igdbId": 141119,
    "title": "Heroes War: Counterattack",
    "titleKo": "Heroes War: Counterattack",
    "genre": [
      "실시간전략",
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2020,
    "developer": "Com2uS",
    "description": "Here comes a perfect combination of turn-based RPG and Action!\nGet ready for war to save the world where the Z-virus wiped out and left only fear.\n\nRe...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2kr8.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 368,
    "igdbId": 187603,
    "title": "MLB 9 Innings 22",
    "titleKo": "MLB 9 Innings 22",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2022,
    "developer": "Com2uS",
    "description": "Enjoy a Major League Baseball game in the palm of your hands! A Major League Baseball game officially licensed by MLB and MLB Players Inc.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8adg.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 369,
    "igdbId": 194702,
    "title": "Summoners War: Chronicles",
    "titleKo": "Summoners War: Chronicles",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2022,
    "developer": "Com2uS",
    "description": "Summoners War: Chronicles is a real-time MMORPG. There are 3 characters that players can choose to play from, each player can eventually get support f...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4w33.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 370,
    "igdbId": 199959,
    "title": "Frostpunk: Beyond the Ice",
    "titleKo": "Frostpunk: Beyond the Ice",
    "genre": [
      "시뮬레이션",
      "전략"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Com2uS",
    "description": "Frostpunk: Beyond the Ice is a strategy and survival game where you have to keep your city running to avoid everything turning to ice. This is an offi...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7oep.jpg",
    "tags": [
      "서바이벌",
      "싱글플레이"
    ]
  },
  {
    "id": 371,
    "igdbId": 214330,
    "title": "Tower Defense: Infinite War",
    "titleKo": "Tower Defense: Infinite War",
    "genre": [
      "전략"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2014,
    "developer": "Com2uS",
    "description": "In the far future, people build a base on a strange planet they don't know about to protect their limited resources. Protect your base from the incess...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a43.jpg",
    "tags": [
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 372,
    "igdbId": 239884,
    "title": "NBA Now 23",
    "titleKo": "NBA Now 23",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2022,
    "developer": "Com2uS",
    "description": "Experience an exciting NBA experience by playing on real NBA courts with real NBA players.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a52.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 373,
    "igdbId": 242783,
    "title": "Downtown Run",
    "titleKo": "Downtown Run",
    "genre": [
      "레이싱"
    ],
    "platform": [
      "Legacy Mobile Device"
    ],
    "releaseYear": 2003,
    "developer": "Com2uS",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6b57.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 374,
    "igdbId": 255104,
    "title": "MLB Rivals",
    "titleKo": "MLB Rivals",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Com2uS",
    "description": "Take your rivalries to the next level in MLB Rivals!\n\nA new officially licensed MLB mobile game with the latest rosters and schedules!\nEnjoy an MLB mo...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6ou7.jpg",
    "tags": [
      "액션",
      "멀티플레이"
    ]
  },
  {
    "id": 375,
    "igdbId": 257648,
    "title": "Minigame Party",
    "titleKo": "Minigame Party",
    "genre": [
      "아케이드"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2023,
    "developer": "Com2uS",
    "description": "Enjoy 13 minigames at once! MiniGame Party. Various minigames and unique characters are just a download away! Tap to play anytime, anywhere!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6t8g.jpg",
    "tags": [
      "액션"
    ]
  },
  {
    "id": 376,
    "igdbId": 267316,
    "title": "Strikers1945: RE",
    "titleKo": "Strikers1945: RE",
    "genre": [
      "슈팅",
      "아케이드"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2023,
    "developer": "Com2uS",
    "description": "Strikers1945: RE, an officially licensed vertical-scrolling shooter game, is here.\nBecome the leading character of the special force, \"Strikers\"!\nExpe...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a49.jpg",
    "tags": [
      "액션",
      "전쟁",
      "싱글플레이"
    ]
  },
  {
    "id": 377,
    "igdbId": 297712,
    "title": "Soul Strike",
    "titleKo": "Soul Strike",
    "genre": [
      "RPG",
      "액션"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Com2uS",
    "description": "Easy Peasy Monster Squishy! Hack and slash like there’s no tomorrow! Soul Strike - Idle RPG is the perfect action idle game that you have been looking...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8374.jpg",
    "tags": [
      "액션",
      "판타지"
    ]
  },
  {
    "id": 378,
    "igdbId": 303125,
    "title": "Briko",
    "titleKo": "Briko",
    "genre": [
      "퍼즐"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Com2uS",
    "description": "BRIKO is a refreshing take on the classic brick breaking game. Wanna relax? Go break some bricks. Wanna see your friend cry? Make your own stage and w...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a0u.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 379,
    "igdbId": 303129,
    "title": "Super Action Hero",
    "titleKo": "Super Action Hero",
    "genre": [
      "격투"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2020,
    "developer": "Com2uS",
    "description": "Super Action Hero: Stick Fight is an epic action mobile game with simple controls.\n\nTap the Stickman to defeat enemies and learn skills to upgrade the...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a0v.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 380,
    "igdbId": 303132,
    "title": "Dungeon Delivery",
    "titleKo": "Dungeon Delivery",
    "genre": [],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2017,
    "developer": "Com2uS",
    "description": "Can you hear the urgent voices of warriors from the far away dungeons who are desperately in need of potions?\nIt's time for you to deliver potions to ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a1b.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 381,
    "igdbId": 303175,
    "title": "The Walking Dead Match 3 Tales",
    "titleKo": "The Walking Dead Match 3 Tales",
    "genre": [
      "퍼즐",
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2023,
    "developer": "Com2uS",
    "description": "The Walkers are coming.\nDefend against enemy survivor groups and Walkers in this never-ending fight for survival.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a3y.jpg",
    "tags": [
      "SF",
      "공포",
      "싱글플레이"
    ]
  },
  {
    "id": 382,
    "igdbId": 303176,
    "title": "Com2uS Pro Baseball V24",
    "titleKo": "Com2uS Pro Baseball V24",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2022,
    "developer": "Com2uS",
    "description": "Enjoy real baseball! The latest in the Compya series, Com2uS Pro Baseball V24! Experience the most realistic professional baseball game created with K...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a3z.jpg",
    "tags": [
      "논픽션",
      "싱글플레이"
    ]
  },
  {
    "id": 383,
    "igdbId": 303178,
    "title": "DragonSky",
    "titleKo": "DragonSky",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2018,
    "developer": "Com2uS",
    "description": "3D high-quality shooting action RPG! Conquer the wider global sky with other players from all around the world.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a4d.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 384,
    "igdbId": 303180,
    "title": "NBA Now 24",
    "titleKo": "NBA Now 24",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Com2uS",
    "description": "NBA Stars Await You in NBA NOW 24! Join the League and Show 'em What You Got!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a53.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 385,
    "igdbId": 303181,
    "title": "Idle Strikers 1945",
    "titleKo": "Idle Strikers 1945",
    "genre": [
      "슈팅",
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Com2uS",
    "description": "Strikers 1945 Fighters Ready to Scramble!\nFighters have gathered and are ready to launch with your command.\nWrite a new history with Fighters!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a58.jpg",
    "tags": [
      "SF",
      "전쟁",
      "싱글플레이"
    ]
  },
  {
    "id": 386,
    "igdbId": 303806,
    "title": "NBA Now 22",
    "titleKo": "NBA Now 22",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2021,
    "developer": "Com2uS",
    "description": "Com2Us has just released a brand new officially licensed NBA game called NBA Now 22, as a basketball simulator of sorts, where players can choose from...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a51.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 387,
    "igdbId": 303807,
    "title": "NBA Now",
    "titleKo": "NBA Now",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Com2uS",
    "description": "If you loved NBA then, you’ll love NBA NOW. Build your championship team and become the greatest All-star, GM, coach of all time.\n\nThis title was deli...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a54.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 388,
    "igdbId": 303960,
    "title": "9 Innings: Pro Baseball 2009",
    "titleKo": "9 Innings: Pro Baseball 2009",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2009,
    "developer": "Com2uS",
    "description": "It's time to play Baseball!\n\nTHE BEST REAL BASEBALL SIMULATION GAME ON THE APP STORE!!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a8h.jpg",
    "tags": [
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 389,
    "igdbId": 303963,
    "title": "9 Innings: Pro Baseball 2011",
    "titleKo": "9 Innings: Pro Baseball 2011",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2010,
    "developer": "Com2uS",
    "description": "REAL MLB players and teams in 9 Innings: Pro Baseball 2011!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a8j.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 390,
    "igdbId": 303968,
    "title": "9 Innings: Pro Baseball 2013",
    "titleKo": "9 Innings: Pro Baseball 2013",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2012,
    "developer": "Com2uS",
    "description": "Enjoy the real-life baseball experience with 9 Innings: 2013 Pro Baseball!\n- Real-time schedule of the actual 2013 baseball league!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a8p.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 391,
    "igdbId": 303969,
    "title": "9 Innings: Pro Baseball 2014",
    "titleKo": "9 Innings: Pro Baseball 2014",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2014,
    "developer": "Com2uS",
    "description": "Get ready for the No. 1 baseball game on mobile! It’s back and better than ever- 9 Innings: 2014 Pro Baseball!\n\nOfficially licensed with the Major Lea...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a8r.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 392,
    "igdbId": 303970,
    "title": "9 Innings: Pro Baseball 2015",
    "titleKo": "9 Innings: Pro Baseball 2015",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2015,
    "developer": "Com2uS",
    "description": "2015 Roster update to Com2us's 9 Innings Pro Baseball 14.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a8s.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 393,
    "igdbId": 303972,
    "title": "9 Innings: Pro Baseball 2016",
    "titleKo": "9 Innings: Pro Baseball 2016",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2016,
    "developer": "Com2uS",
    "description": "Batter up for 9 Innings: 2016 Pro Baseball!\n- New opening day roster for each team applied!\n- 31 new players including Trevor Story and Joey Rickard.\n...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8a8t.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 394,
    "igdbId": 304051,
    "title": "MLB 9 Innings",
    "titleKo": "MLB 9 Innings",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2016,
    "developer": "Com2uS",
    "description": "​Enjoy a Major League Baseball game in the palm of your hands! Mike Trout's favorite baseball game, MLB 9 Innings - an officially licensed MLB Mobile ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8aca.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 395,
    "igdbId": 304063,
    "title": "MLB 9 Innings 17",
    "titleKo": "MLB 9 Innings 17",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2017,
    "developer": "Com2uS",
    "description": "Batter up for MLB 9 Innings 17!\n- Roster update to the 2016-17 MLB Season!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8acz.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 396,
    "igdbId": 304070,
    "title": "MLB 9 Innings 20",
    "titleKo": "MLB 9 Innings 20",
    "genre": [
      "시뮬레이션",
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2020,
    "developer": "Com2uS",
    "description": "5.0.2\n- MLB 9 Innings 2020 season has been updated!\n- A new roster has been applied for the 2020 season.\n- Cody Bellinger has joined us as a new highl...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8adc.jpg",
    "tags": [
      "논픽션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 397,
    "igdbId": 321667,
    "title": "MLB Perfect Inning 24",
    "titleKo": "MLB Perfect Inning 24",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Com2uS",
    "description": "Officially licensed MLB Baseball Game! Dive into an MLB live mobile baseball game, featuring the 2023 Willie Mays World Series MVP, Corey Seager! Expe...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co90qz.jpg",
    "tags": [
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 398,
    "igdbId": 84109,
    "title": "Lord of Dice",
    "titleKo": "Lord of Dice",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Kakao Games",
    "description": "Strategic Anime RPG with Hero Collection and Dice Mechanics!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2qlb.jpg",
    "tags": []
  },
  {
    "id": 399,
    "igdbId": 101038,
    "title": "Grand Chase: Dimensional Chaser",
    "titleKo": "Grand Chase: Dimensional Chaser",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2017,
    "developer": "KOG studios",
    "description": "Grand Chase: Dimensional Chaser, also known as Grand Chase for kakao in South Korea and just called GrandChase in the app, is a mobile game developed ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coadvz.jpg",
    "tags": [
      "액션",
      "MMO"
    ]
  },
  {
    "id": 400,
    "igdbId": 288993,
    "title": "ROM: Remember of Majesty",
    "titleKo": "ROM: Remember of Majesty",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Kakao Games",
    "description": "Embark on an epic journey through a captivating realm teeming with marvels and trials in ROM: Remember of Majesty, an immersive MMORPG brought to you ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa21z.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "MMO"
    ]
  },
  {
    "id": 401,
    "igdbId": 319994,
    "title": "Gran Saga Idle: Knights x Knights",
    "titleKo": "Gran Saga Idle: Knights x Knights",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Kakao Games",
    "description": "Adventure in the Esprogen continent, the Great Continent, and the Gerus Empire,\nBuild relationships with veteran warriors and make them your friends!\n...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8y6u.jpg",
    "tags": [
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 402,
    "igdbId": 353,
    "title": "Battlefield Online",
    "titleKo": "Battlefield Online",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2010,
    "developer": "EA Digital Illusions CE",
    "description": "A free to play version of Battlefield 2 and Battlefield 2142 and released specifically for the South Korean market by Neowiz Games, EA and DICE.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1rt5.jpg",
    "tags": [
      "멀티플레이"
    ]
  },
  {
    "id": 403,
    "igdbId": 26899,
    "title": "Bless Global",
    "titleKo": "Bless Global",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Neowiz Bless Studio",
    "description": "Bless - is a huge world, which has been simmering struggle between the Empire and the Union of Giron. Different races, each with its own history and p...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co93t2.jpg",
    "tags": [
      "액션",
      "판타지",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 404,
    "igdbId": 42724,
    "title": "DJMax Portable 2",
    "titleKo": "DJMax Portable 2",
    "genre": [
      "음악"
    ],
    "platform": [
      "PlayStation Portable"
    ],
    "releaseYear": 2007,
    "developer": "Neowiz MUCA",
    "description": "DJ Max Portable 2 introduces one more gameplay mode and offers a song selection of more than 60 tunes. In the new Fever Mode, you fill up your Fever a...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2ofn.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 405,
    "igdbId": 64493,
    "title": "DJMax Ray",
    "titleKo": "DJMax Ray",
    "genre": [
      "음악"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2012,
    "developer": "Neowiz MUCA",
    "description": "DJ Max Ray is the mobile version of Pentavision's popular rhythm game series.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/eemfncnzlekayuyb3ihe.jpg",
    "tags": [
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 406,
    "igdbId": 66610,
    "title": "Rockman Online",
    "titleKo": "Rockman Online",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Neowiz Games",
    "description": "A cancelled Mega Man game from Capcom. It was being jointly developed with Neowiz, a Korean game maker. At the time of its initial announcement, it wa...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5tpl.jpg",
    "tags": [
      "SF",
      "MMO"
    ]
  },
  {
    "id": 407,
    "igdbId": 92492,
    "title": "Tap Sonic",
    "titleKo": "Tap Sonic",
    "genre": [
      "음악"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Neowiz",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4blc.jpg",
    "tags": []
  },
  {
    "id": 408,
    "igdbId": 108873,
    "title": "Tapsonic Top",
    "titleKo": "Tapsonic Top",
    "genre": [
      "음악"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2017,
    "developer": "Neowiz",
    "description": "Tapsonic TOP is a rhythm game and mobile spin-off of the DJMAX franchise under the Tapsonic banner alongside Tapsonic World Champion. The game boasts ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8vha.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 409,
    "igdbId": 112120,
    "title": "Brave Nine",
    "titleKo": "Brave Nine",
    "genre": [
      "RPG",
      "전략",
      "전술",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2019,
    "developer": "Neowiz",
    "description": "The Empire has fallen, and the Age of Great Mercenaries Now Begins!\n\nCreate Your Ultimate Team And Strike Down Your Enemies!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4lr2.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 410,
    "igdbId": 138548,
    "title": "Guitar Girl",
    "titleKo": "Guitar Girl",
    "genre": [
      "음악",
      "시뮬레이션",
      "아케이드"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2020,
    "developer": "Neowiz",
    "description": "I want to make people happy with my music.\nAlthough I'm shy and unsure of myself,\nI'll do my best to fulfill this dream!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5xrd.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 411,
    "igdbId": 174818,
    "title": "Cats & Soup",
    "titleKo": "Cats & Soup",
    "genre": [
      "시뮬레이션"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2021,
    "developer": "Neowiz",
    "description": "Looking for a cute cat game?\nHere is a peaceful animal forest where cats boil their delicious soup!\nAn idle relaxing cat game perfect for cat moms and...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3xxg.jpg",
    "tags": []
  },
  {
    "id": 412,
    "igdbId": 225047,
    "title": "DJMax Respect V: Chunithm Pack",
    "titleKo": "DJMax Respect V: Chunithm Pack",
    "genre": [
      "레이싱",
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "Neowiz",
    "description": "DJMax Respect V: Chunithm Pack! Now enjoy the songs of Chunithm in DJMAX RESPECT V.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob4pz.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 413,
    "igdbId": 225048,
    "title": "DJMax Respect V: Deemo Pack",
    "titleKo": "DJMax Respect V: Deemo Pack",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "Neowiz",
    "description": "DJMAX RESPECT V Deemo DLC!! Now enjoy the songs of Deemo in DJMAX RESPECT V.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagbg.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 414,
    "igdbId": 225050,
    "title": "DJMax Respect V: Portable 3 Pack",
    "titleKo": "DJMax Respect V: Portable 3 Pack",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2021,
    "developer": "Neowiz",
    "description": "DJMax Respect V: Portable 3 Pack! Now enjoy the songs of DJMAX Portable 3 in DJMax Respect V.\nThis DLC contains a total of 24 songs.\nNow enjoy the son...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagbn.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 415,
    "igdbId": 225051,
    "title": "DJMax Respect V: Technika Tune & Q Pack",
    "titleKo": "DJMax Respect V: Technika Tune & Q Pack",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2022,
    "developer": "Neowiz",
    "description": "DJMAX RESPECT V - TECHNIKA TUNE & Q PACK! Now enjoy the songs of DJMAX TECHNIKA TUNE & Q in DJMAX RESPECT V.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagbe.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 416,
    "igdbId": 225053,
    "title": "DJMax Respect V: Technika 2 Pack",
    "titleKo": "DJMax Respect V: Technika 2 Pack",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "Neowiz",
    "description": "DJMax Respect V: Technika 2 Pack! Now enjoy the songs of DJMAX Technika 2 in DJMax Respect V.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagf0.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 417,
    "igdbId": 225054,
    "title": "DJMax Respect V: Nexon Pack",
    "titleKo": "DJMax Respect V: Nexon Pack",
    "genre": [
      "레이싱",
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2021,
    "developer": "Neowiz",
    "description": "DJMAX Collaboration with NEXON's popular games! Enjoy the tracks from NEXON in DJMAX RESPECT /V!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagbh.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 418,
    "igdbId": 225055,
    "title": "DJMax Respect V: V Extension II Pack",
    "titleKo": "DJMax Respect V: V Extension II Pack",
    "genre": [
      "음악"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2022,
    "developer": "Neowiz",
    "description": "DJMAX RESPECT V - V EXTENSION II DLC!! Meet the 'V Original Music' package now!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagb6.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 419,
    "igdbId": 225058,
    "title": "DJMax Respect V: Technika Pack",
    "titleKo": "DJMax Respect V: Technika Pack",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "Neowiz",
    "description": "Meet the 'DJMAX TECHNIKA Song' package now!\nThis DLC contains a total of 21 songs.\nNow enjoy the songs of DJMAX TECHNIKA in DJMAX RESPECT V.\n\nDJMAX RE...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagf2.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 420,
    "igdbId": 234457,
    "title": "Baseball Clash",
    "titleKo": "Baseball Clash",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2020,
    "developer": "Neowiz",
    "description": "Baseball Clash is a multiplayer baseball game.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7txb.jpg",
    "tags": [
      "멀티플레이"
    ]
  },
  {
    "id": 421,
    "igdbId": 239342,
    "title": "DJMax Respect V: Ez2on Pack",
    "titleKo": "DJMax Respect V: Ez2on Pack",
    "genre": [
      "음악",
      "레이싱",
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2023,
    "developer": "Neowiz",
    "description": "Now enjoy the songs of Ez2on in DjMax Respect V.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagb5.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 422,
    "igdbId": 252048,
    "title": "DJMax Respect V: V Extension IV Pack",
    "titleKo": "DJMax Respect V: V Extension IV Pack",
    "genre": [
      "음악",
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2023,
    "developer": "Neowiz",
    "description": "Meet the 'DJMax Respect V Original Song' package now! This DLC contains a total of 20 Original songs.\n\nDJMAX RESPECT V - EXTENSION IV Track List\n\n1 Gl...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagba.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 423,
    "igdbId": 261875,
    "title": "DJMax Respect V: Estimate Pack",
    "titleKo": "DJMax Respect V: Estimate Pack",
    "genre": [
      "레이싱",
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2021,
    "developer": "Neowiz",
    "description": "Meet the ' ESTIMATE, LLC. Song' package now!\nThis DLC contains a total of 5 songs.\nNow enjoy the songs of ESTIMATE, LLC. in DJMAX RESPECT V.\n\nDJMAX RE...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagbp.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 424,
    "igdbId": 261876,
    "title": "DJMax Respect V: Girls' Frontline Pack",
    "titleKo": "DJMax Respect V: Girls' Frontline Pack",
    "genre": [
      "음악",
      "레이싱",
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2020,
    "developer": "Neowiz",
    "description": "DJMAX RESPECT V - GIRLS' FRONTLINE PACK!\nMeet the 'GIRLS' FRONTLINE Song' package now!\nThis DLC contains a total of 3 songs.\nNow enjoy the songs of GI...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagbl.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 425,
    "igdbId": 265635,
    "title": "DJMax Respect V: MapleStory Pack",
    "titleKo": "DJMax Respect V: MapleStory Pack",
    "genre": [
      "레이싱",
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2023,
    "developer": "Neowiz",
    "description": "DJMax Respect V - MapleStory Pack Now enjoy the songs of MapleStory in DJMaxRespect V.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagb7.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 426,
    "igdbId": 279537,
    "title": "DJMax Respect V: V Extension V Pack",
    "titleKo": "DJMax Respect V: V Extension V Pack",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Neowiz",
    "description": "Meet the 'V Original Music' package now!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob4rw.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 427,
    "igdbId": 283534,
    "title": "Konjiki no Gash Bell!!: Friends of Eternal Bonds",
    "titleKo": "Konjiki no Gash Bell!!: Friends of Eternal Bonds",
    "genre": [],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Neowiz",
    "description": "A gacha RPG mobile game based around the Konjiki No Gash Bell/Zatch Bell anime.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7nnt.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 428,
    "igdbId": 293444,
    "title": "DJMax Respect V: Falcom Pack",
    "titleKo": "DJMax Respect V: Falcom Pack",
    "genre": [
      "스포츠"
    ],
    "platform": [
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2024,
    "developer": "Neowiz",
    "description": "Meet the 'Falcom Song' package now!\nThis DLC contains a total of 10 songs.\nNow enjoy the songs of Falcom in DJMAX RESPECT V.\nDJMAX RESPECT V - Falcom ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagb9.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 429,
    "igdbId": 296555,
    "title": "Oh My Anne",
    "titleKo": "Oh My Anne",
    "genre": [
      "포인트앤클릭",
      "퍼즐",
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Neowiz",
    "description": "Embark on a serene adventure in \"Oh My Anne\"!\n\nExperience the life of Anne Shirley in Avonlea, as you immerse yourself in calming match-3 puzzles and ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaj7k.jpg",
    "tags": [
      "키즈"
    ]
  },
  {
    "id": 430,
    "igdbId": 307059,
    "title": "DJMax Respect V: V Liberty Pack",
    "titleKo": "DJMax Respect V: V Liberty Pack",
    "genre": [
      "레이싱",
      "스포츠"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Neowiz",
    "description": "DJMAX RESPECT V - V LIBERTY PACK!! Meet the 'V Original Music' package now!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob4qd.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 431,
    "igdbId": 326531,
    "title": "DJMax Respect V: V Liberty II Pack",
    "titleKo": "DJMax Respect V: V Liberty II Pack",
    "genre": [
      "음악",
      "스포츠"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Neowiz",
    "description": "Meet the 'DJMAX RESPECT V Original Song' package now!\nThis DLC contains a total of 20 Original songs.\n\nNow enjoy the songs of V Original Sounds in DJM...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob4q8.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 432,
    "igdbId": 326533,
    "title": "DJMAX Respect V: Tekken Pack",
    "titleKo": "DJMAX Respect V: Tekken Pack",
    "genre": [
      "음악",
      "스포츠"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2024,
    "developer": "Neowiz",
    "description": "DJMAX Respect V: Tekken Pack!\nMeet the 'TEKKEN Series Song' package now!\nThis DLC contains a total of 12 songs.\nNow enjoy the songs of TEKKEN in DJMAX...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co99su.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 433,
    "igdbId": 344079,
    "title": "DJMax Respect V: Blue Archive Pack",
    "titleKo": "DJMax Respect V: Blue Archive Pack",
    "genre": [
      "음악",
      "스포츠"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2025,
    "developer": "Neowiz",
    "description": "Meet the 'Blue Archive Song' package now! This DLC contains a total of 15 songs.\nNow enjoy the songs of Blue Archive in DJMAX RESPECT V.\n\nDJMAX RESPEC...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobhi3.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 434,
    "igdbId": 351490,
    "title": "DJMax Respect V: V Liberty III Pack",
    "titleKo": "DJMax Respect V: V Liberty III Pack",
    "genre": [
      "음악",
      "아케이드"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2025,
    "developer": "Neowiz",
    "description": "Meet the 'DJMAX RESPECT V Original Song' package now!\nThis DLC contains a total of 20 Original songs.\nNow enjoy the songs of V Original Sounds in DJMA...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob4qb.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 435,
    "igdbId": 366929,
    "title": "DJMax Respect V: Arcaea Pack",
    "titleKo": "DJMax Respect V: Arcaea Pack",
    "genre": [
      "음악",
      "스포츠"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "Xbox One"
    ],
    "releaseYear": 2025,
    "developer": "Neowiz",
    "description": "Meet the 'Arcaea Song' package now!\nThis DLC contains a total of 15 songs.\nNow enjoy the songs of Arcaea in DJMAX RESPECT V.\n\nDJMAX RESPECT V - Arcaea...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coagap.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 436,
    "igdbId": 383046,
    "title": "DJMax Respect: Chunithm Pack",
    "titleKo": "DJMax Respect: Chunithm Pack",
    "genre": [],
    "platform": [
      "PS4"
    ],
    "releaseYear": 2020,
    "developer": "Neowiz",
    "description": "Meet songs from Chunithm in DJMax Respect!!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob4q0.jpg",
    "tags": []
  },
  {
    "id": 437,
    "igdbId": 65944,
    "title": "OvenBreak Infinity",
    "titleKo": "OvenBreak Infinity",
    "genre": [
      "플랫포머"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2010,
    "developer": "Devsisters",
    "description": "Jump, Slide, and Swing with Ginger Brave in his mad dash for freedom!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7ovd.jpg",
    "tags": [
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 438,
    "igdbId": 74416,
    "title": "Cookie Run",
    "titleKo": "Cookie Run",
    "genre": [
      "플랫포머",
      "아케이드"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2013,
    "developer": "Devsisters",
    "description": "Cookie Run is an endless runner platformer based on the story of the Gingerbread Man, here named GingerBrave. Run, jump, and slide through a colorful ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7tte.jpg",
    "tags": [
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 439,
    "igdbId": 103216,
    "title": "Tape it Up!",
    "titleKo": "Tape it Up!",
    "genre": [
      "아케이드"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2017,
    "developer": "Devsisters",
    "description": "You have to tape up all these boxes real quick! Use everything you can think of. No tape? Use cats! No cats? Use bacon! (Mmm… bacon) Become a Tape Mas...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8dwo.jpg",
    "tags": [
      "액션"
    ]
  },
  {
    "id": 440,
    "igdbId": 108553,
    "title": "CookieWars",
    "titleKo": "CookieWars",
    "genre": [
      "전략"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2018,
    "developer": "Devsisters",
    "description": "CookieWars was a game from the Cookie Run franchise by Devsisters. Although retaining almost the same characters as other other games in the franchise...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4on4.jpg",
    "tags": [
      "판타지"
    ]
  },
  {
    "id": 441,
    "igdbId": 133855,
    "title": "Solitaire: Decked Out",
    "titleKo": "Solitaire: Decked Out",
    "genre": [
      "퍼즐",
      "카드/보드게임"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2016,
    "developer": "Devsisters",
    "description": "The Classic Solitaire you know and love but WITHOUT Ads.\nUnlock themed decks and discover unique winning ceremonies!\n\nBeat the game to earn coins and ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8yne.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 442,
    "igdbId": 198314,
    "title": "OvenBreak 2",
    "titleKo": "OvenBreak 2",
    "genre": [
      "플랫포머",
      "아케이드"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2012,
    "developer": "Devsisters",
    "description": "OvenBreak 2 is the second game in the Cookie Run series and is the sequel to Devsisters’ first game OvenBreak. Similar to the first game, this game is...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7ov9.jpg",
    "tags": [
      "판타지"
    ]
  },
  {
    "id": 443,
    "igdbId": 198315,
    "title": "Cookie Run: Puzzle World",
    "titleKo": "Cookie Run: Puzzle World",
    "genre": [
      "퍼즐"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2020,
    "developer": "Devsisters",
    "description": "Cookie Run: Puzzle World, titled Cookie Run: Jelly Pop during the soft launch, CookiePuzzle during early development, and Hello! Brave Cookies during ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4on5.jpg",
    "tags": [
      "판타지"
    ]
  },
  {
    "id": 444,
    "igdbId": 284436,
    "title": "OvenBreak",
    "titleKo": "OvenBreak",
    "genre": [
      "플랫포머"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2009,
    "developer": "Devsisters",
    "description": "OvenBreak is a 2D side-scrolling endless runner/auto-run platformer starring the gingerbread man named GingerBrave. He is trying to escape from the wi...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7ovb.jpg",
    "tags": [
      "판타지"
    ]
  },
  {
    "id": 445,
    "igdbId": 325170,
    "title": "Cookie Run India",
    "titleKo": "Cookie Run India",
    "genre": [
      "플랫포머",
      "아케이드"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Devsisters",
    "description": "Enjoy a colorful running game—invite friends to play, laugh, and relax together!\n\nWelcome to CookieRun India, the ultimate running game that combines ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co94zd.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 446,
    "igdbId": 286672,
    "title": "Stellar Blade: Digital Deluxe Edition",
    "titleKo": "Stellar Blade: Digital Deluxe Edition",
    "genre": [
      "어드벤처"
    ],
    "platform": [
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "SHIFT UP",
    "description": "Edition includes:\n• Stellar Blade full game for PS5.\n• Stargazer Suit for EVE.\n• Half-rim Glasses for EVE.\n• Quadruple Rectangle Earrings for EVE.\n• S...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co853a.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 447,
    "igdbId": 317626,
    "title": "Stellar Blade x Nier: Automata",
    "titleKo": "Stellar Blade x Nier: Automata",
    "genre": [],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2024,
    "developer": "SHIFT UP",
    "description": "In this DLC, the character “Emil’s Shop” from the action RPG NieR:Automata, produced by Square Enix and directed by Yoko Taro, appears with his item s...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa10x.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 448,
    "igdbId": 331207,
    "title": "Stellar Blade x Goddess of Victory: Nikke",
    "titleKo": "Stellar Blade x Goddess of Victory: Nikke",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "SHIFT UP",
    "description": "Worlds collide in an epic cross-over of heroic proportions in this add-on expansion for Stellar Blade featuring mini games, a new Boss showdown and un...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa10v.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 449,
    "igdbId": 346749,
    "title": "Stellar Blade: Complete Edition",
    "titleKo": "Stellar Blade: Complete Edition",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "SHIFT UP",
    "description": "Edition includes:\n• Stellar Blade\n• Planet Diving Suit (Captain) for EVE\n• Fluffy Bear Pack for the Drone\n\nBonus content:\n• Stargazer Suit for EVE\n• H...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9wcx.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 450,
    "igdbId": 347557,
    "title": "Stellar Blade 2",
    "titleKo": "Stellar Blade 2",
    "genre": [
      "RPG"
    ],
    "platform": [],
    "releaseYear": 2024,
    "developer": "SHIFT UP",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9xfa.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 451,
    "igdbId": 350767,
    "title": "Stellar Blade: Twin Expansion Pack",
    "titleKo": "Stellar Blade: Twin Expansion Pack",
    "genre": [],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "SHIFT UP",
    "description": "Enrich your Stellar Blade universe with two add-on expansions featuring cross-overs with NieR:Automata and GODDESS OF VICTORY: NIKKE.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coa112.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 452,
    "igdbId": 376187,
    "title": "Stellar Blade: Tachyon Pack",
    "titleKo": "Stellar Blade: Tachyon Pack",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PC",
      "PS5"
    ],
    "releaseYear": 2025,
    "developer": "SHIFT UP",
    "description": "Refresh your look for the ongoing fight to save humanity with this fashionable add-on expansion for Stellar Blade - featuring a new costume for EVE, a...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coasq6.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이"
    ]
  },
  {
    "id": 453,
    "igdbId": 378742,
    "title": "Goddess of Victory: Nikke - No caller ID",
    "titleKo": "Goddess of Victory: Nikke - No caller ID",
    "genre": [],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2022,
    "developer": "SHIFT UP",
    "description": "No Caller ID follows the story of Counters squad who are tasked in finding the source of a mysterious transmission sourced from the surface, believed ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaw4p.jpg",
    "tags": []
  },
  {
    "id": 454,
    "igdbId": 119204,
    "title": "Overhit",
    "titleKo": "Overhit",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2017,
    "developer": "Nat Games",
    "description": "A Visual Masterpiece of Epic Battle!\n\nWitness unforgettable characters and locations, all rendered in full 3D with the power of Unreal Engine 4!\n\nWelc...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobm0c.jpg",
    "tags": [
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 455,
    "igdbId": 262581,
    "title": "Moonlight Sculptor: Darkgamer",
    "titleKo": "Moonlight Sculptor: Darkgamer",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Windows Mobile",
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "XLGAMES",
    "description": "Step into the era where the renowned adventurer, Weed, wove his enigmatic and unparalleled legacy. Embark on a journey to conquer the Verisa Continent...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6yyb.jpg",
    "tags": []
  },
  {
    "id": 456,
    "igdbId": 317622,
    "title": "ArcheAge Chronicles",
    "titleKo": "ArcheAge Chronicles",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Xbox Series",
      "PC",
      "PS5"
    ],
    "releaseYear": 2026,
    "developer": "XLGAMES",
    "description": "Explore Auroria, a vast and vibrant world brimming with rich lore and thrilling action. ArcheAge Chronicles delivers an immersive experience that will...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8xgc.jpg",
    "tags": [
      "액션",
      "판타지",
      "샌드박스",
      "오픈월드",
      "멀티플레이"
    ]
  },
  {
    "id": 457,
    "igdbId": 366870,
    "title": "The Cube, Save Us",
    "titleKo": "The Cube, Save Us",
    "genre": [
      "액션"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "XLGAMES",
    "description": "A post-apocalyptic extraction action game built around brutal, close-quarters combat. Step through the Cube Gate and discover ever-shifting worlds fil...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coap4g.jpg",
    "tags": [
      "액션",
      "서바이벌",
      "멀티플레이",
      "협동",
      "MMO"
    ]
  },
  {
    "id": 458,
    "igdbId": 67279,
    "title": "Hellgate: Tokyo",
    "titleKo": "Hellgate: Tokyo",
    "genre": [
      "슈팅",
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2012,
    "developer": "HanbitSoft",
    "description": "An expansion to Hellgate: London with a new developer. Launched under a free-to-play model.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8ivm.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "역사",
      "MMO"
    ]
  },
  {
    "id": 459,
    "igdbId": 145617,
    "title": "Tahl: Uncover the Evil Within",
    "titleKo": "Tahl: Uncover the Evil Within",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 1999,
    "developer": "HanbitSoft",
    "description": "\"Tahl\": Uncover the Evil Within is an isometric action RPG dungeon crawler where the player fights against hordes of ghosts and demons from East Asian...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8t9x.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 460,
    "igdbId": 199265,
    "title": "Mythos",
    "titleKo": "Mythos",
    "genre": [
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2022,
    "developer": "HanbitSoft",
    "description": "Mythos is a Hack & Slash RPG game that offers exciting experience that makes you want to play again and again with unique content, such as a different...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co5b14.jpg",
    "tags": [
      "액션",
      "싱글플레이"
    ]
  },
  {
    "id": 461,
    "igdbId": 13958,
    "title": "Arcturus: The Curse and Loss of Divinity",
    "titleKo": "Arcturus: The Curse and Loss of Divinity",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2000,
    "developer": "Gravity",
    "description": "Korean RPG developed by Gravity (makers of Ragnarok Online) and Sonnori and later published in Japan by Nihon Falcom. Predecessor to Ragnarok Online w...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co28mi.jpg",
    "tags": [
      "액션"
    ]
  },
  {
    "id": 462,
    "igdbId": 15888,
    "title": "Dragon Saga",
    "titleKo": "Dragon Saga",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2009,
    "developer": "Gravity Interactive",
    "description": "Dragon Saga is a free to play arcade style side scrolling 3D Fantasy MMORPG set in a world of Dragons and magic. Choose one of six classes (Warrior, M...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co493q.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 463,
    "igdbId": 17530,
    "title": "BattleSpace",
    "titleKo": "BattleSpace",
    "genre": [
      "전략"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mac"
    ],
    "releaseYear": 2015,
    "developer": "Gravity Europe",
    "description": "BattleSpace is a sci-fi flash game designed to play in the comfort of your web browser. In this free online strategy game, you step into the role of a...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob8sy.jpg",
    "tags": [
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 464,
    "igdbId": 51312,
    "title": "Ragnarok Online II: The Legend of The Second",
    "titleKo": "Ragnarok Online II: The Legend of The Second",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2012,
    "developer": "Gravity",
    "description": "Return to the beautiful and dangerous world of Midgard! Inspired by Norse mythology, the much-anticipated sequel to the groundbreaking Ragnarok Online...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2r3j.jpg",
    "tags": [
      "액션",
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 465,
    "igdbId": 51429,
    "title": "Ragnarok Re:Start",
    "titleKo": "Ragnarok Re:Start",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2017,
    "developer": "Gravity Interactive",
    "description": "Ragnarok Online RE:START is a fast-paced, 3rd person fantasy MMORPG, where friends can make parties, groups can make guilds, and the powerful can batt...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob9ii.jpg",
    "tags": [
      "액션",
      "MMO"
    ]
  },
  {
    "id": 466,
    "igdbId": 72865,
    "title": "Ragnarok Online 2: The Gate of the World",
    "titleKo": "Ragnarok Online 2: The Gate of the World",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Gravity",
    "description": "A planned sequel to Ragnarok Online that was canceled in 2010 after a long stint in open beta. It was replaced by Ragnarok Online 2: Legend of the Sec...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co7yja.jpg",
    "tags": [
      "액션",
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 467,
    "igdbId": 80593,
    "title": "Requiem: Memento Mori",
    "titleKo": "Requiem: Memento Mori",
    "genre": [
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Gravity Corporation",
    "description": "Requiem is a MMORPG set in a post-apocalyptic universe. It uses Havok physics for some special effects.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co28mh.jpg",
    "tags": [
      "공포",
      "MMO"
    ]
  },
  {
    "id": 468,
    "igdbId": 81020,
    "title": "Nonograms Prophecy",
    "titleKo": "Nonograms Prophecy",
    "genre": [
      "퍼즐",
      "전략",
      "인디"
    ],
    "platform": [
      "PC",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "No Gravity Games",
    "description": "A well-known nonogram puzzle: figure out the positions of the filled pixels in a grid to complete a picture. Choose the small-sized puzzle for casual,...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2y41.jpg",
    "tags": [
      "교육",
      "싱글플레이"
    ]
  },
  {
    "id": 469,
    "igdbId": 153631,
    "title": "Ragnarok X: Next Generation",
    "titleKo": "Ragnarok X: Next Generation",
    "genre": [
      "격투",
      "RPG",
      "액션"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2021,
    "developer": "Gravity",
    "description": "Mobile MMORPG from the Ragnarok Online Franchise developed by Gravity Co.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3bt5.jpg",
    "tags": [
      "액션",
      "판타지",
      "경영",
      "파티",
      "멀티플레이"
    ]
  },
  {
    "id": 470,
    "igdbId": 175719,
    "title": "Ragnarok: The Lost Memories",
    "titleKo": "Ragnarok: The Lost Memories",
    "genre": [
      "RPG",
      "어드벤처",
      "인디",
      "카드/보드게임"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2020,
    "developer": "Gravity Interactive",
    "description": "Ragnarok: The Lost Memories, the follow-up to Ragnarok Online, is finally here! Ragnarok: The Lost Memories brings back all the nostalgia and classic ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co4bx6.jpg",
    "tags": [
      "판타지",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 471,
    "igdbId": 214383,
    "title": "Ragnarok Arena",
    "titleKo": "Ragnarok Arena",
    "genre": [
      "실시간전략",
      "RPG",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2022,
    "developer": "Gravity",
    "description": "Mobile Strategic RPG based on the famous Characters and Legendary Monsters of Ragnarok Online!",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6bm5.jpg",
    "tags": [
      "액션",
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 472,
    "igdbId": 243421,
    "title": "Ragnarok Tactics",
    "titleKo": "Ragnarok Tactics",
    "genre": [
      "실시간전략",
      "RPG",
      "전략",
      "어드벤처"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Gravity",
    "description": "Ragnarök Tactics is a tactical mobile game based on Ragnarok Online.\n\nThe international servers closed their servers on May 18 of 2022 after a scant 2...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6bm3.jpg",
    "tags": [
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 473,
    "igdbId": 334425,
    "title": "Ragnarok M: Classic",
    "titleKo": "Ragnarok M: Classic",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2025,
    "developer": "Gravity Interactive",
    "description": "Zeny Everywhere Zeny Buys It All\n\nDive into Ragnarok M: Classic, a fair, shop-free adventure focused on gameplay! Zeny is the only currency, with ever...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9ix2.jpg",
    "tags": [
      "액션",
      "싱글플레이",
      "멀티플레이",
      "MMO"
    ]
  },
  {
    "id": 474,
    "igdbId": 364821,
    "title": "Ragnarok: The New World",
    "titleKo": "Ragnarok: The New World",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Gravity",
    "description": "Ragnarok: The New World is a massive online role-playing adventure set in the legendary world of Midgard. Explore vast fields, bustling cities, and my...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coafj3.jpg",
    "tags": [
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 475,
    "igdbId": 365514,
    "title": "Redshift",
    "titleKo": "Redshift",
    "genre": [
      "인디"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2025,
    "developer": "Gravity Interactive",
    "description": "A short solo developed psychological narrative horror game where you close your eyes to reveal a hidden layer of reality, the REDSHIFT. Uncover the se...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaf2d.jpg",
    "tags": [
      "공포",
      "싱글플레이"
    ]
  },
  {
    "id": 476,
    "igdbId": 378514,
    "title": "Letters to Rosa",
    "titleKo": "Letters to Rosa",
    "genre": [
      "비주얼노벨"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mac"
    ],
    "releaseYear": 2025,
    "developer": "Gravity House",
    "description": "An epistolary visual novel by Ophelia Cassandra Green.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coavob.jpg",
    "tags": []
  },
  {
    "id": 477,
    "igdbId": 390963,
    "title": "Codename: Typhoon",
    "titleKo": "Codename: Typhoon",
    "genre": [
      "비주얼노벨"
    ],
    "platform": [
      "Linux",
      "PC",
      "Mac"
    ],
    "releaseYear": 2026,
    "developer": "Gravity House",
    "description": "A spy-themed visual novel produced by Gravity House for the Ryona Yuri VN Jam.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cobq5c.jpg",
    "tags": [
      "액션",
      "판타지",
      "SF",
      "스릴러"
    ]
  },
  {
    "id": 478,
    "igdbId": 57366,
    "title": "MU Legend",
    "titleKo": "MU Legend",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2017,
    "developer": "Webzen",
    "description": "MU Legend is a dark fantasy hack-and-slash MMORPG that combines traditional dungeon crawler elements with action RPG mechanics. Players explore a vast...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coazjb.jpg",
    "tags": [
      "액션",
      "판타지",
      "멀티플레이",
      "협동",
      "MMO"
    ]
  },
  {
    "id": 479,
    "igdbId": 63888,
    "title": "Arctic Combat",
    "titleKo": "Arctic Combat",
    "genre": [
      "슈팅"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Webzen",
    "description": "Arctic Combat is a Free-to-play online first-person shooter featuring a realistic gameplay experience powered by the Unreal Engine. Arctic Combat revo...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob2hq.jpg",
    "tags": [
      "전쟁",
      "멀티플레이"
    ]
  },
  {
    "id": 480,
    "igdbId": 67795,
    "title": "Parfait Station",
    "titleKo": "Parfait Station",
    "genre": [
      "슈팅",
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Webzen",
    "description": "This is an unreleased MMO from Webzen that focused on PVP and shooter gameplay.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co40d1.jpg",
    "tags": [
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 481,
    "igdbId": 73011,
    "title": "Huxley: The Dystopia",
    "titleKo": "Huxley: The Dystopia",
    "genre": [
      "슈팅",
      "RPG"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Webzen",
    "description": "Huxley: The Dystopia was published by Webzen in Korea, and internatinally in 2010 after NHN USA stopped hosting its beta. It was developed by Webzen;s...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co247t.jpg",
    "tags": [
      "액션",
      "SF",
      "싱글플레이",
      "멀티플레이",
      "협동"
    ]
  },
  {
    "id": 482,
    "igdbId": 91269,
    "title": "R2 Online: Reign of Revolution",
    "titleKo": "R2 Online: Reign of Revolution",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [],
    "releaseYear": 2024,
    "developer": "Webzen",
    "description": "R2 Online is a MMORPG game with a focus on player-vs-player combat. The game takes place in the fantasy world, torn apart by endless conflicts between...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co25he.jpg",
    "tags": [
      "판타지",
      "오픈월드",
      "MMO"
    ]
  },
  {
    "id": 483,
    "igdbId": 114414,
    "title": "QubeTown",
    "titleKo": "QubeTown",
    "genre": [
      "시뮬레이션"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2019,
    "developer": "Webzen",
    "description": "QubeTown is a mobile town simulation social network game that essentially challenges users to manage their own town by constructing buildings, produci...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1iuo.jpg",
    "tags": [
      "싱글플레이"
    ]
  },
  {
    "id": 484,
    "igdbId": 120435,
    "title": "First Hero",
    "titleKo": "First Hero",
    "genre": [
      "전략"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2018,
    "developer": "Webzen",
    "description": "Join a group of legendary heroes from history to test your skills in dynamic and strategic battles!\nUtilize the unique skills each hero brings to the ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1mi8.jpg",
    "tags": [
      "판타지",
      "전쟁",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 485,
    "igdbId": 324799,
    "title": "Terbis",
    "titleKo": "Terbis",
    "genre": [
      "실시간전략"
    ],
    "platform": [],
    "releaseYear": 2024,
    "developer": "Webzen",
    "description": "\"A being who dreams, and a being born from dreams... A journey on the border between dreams and reality will soon begin.\"",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co94l1.jpg",
    "tags": [
      "판타지"
    ]
  },
  {
    "id": 486,
    "igdbId": 381500,
    "title": ".Hack//Sign SK Telecom",
    "titleKo": ".Hack//Sign SK Telecom",
    "genre": [
      "RPG",
      "턴제전략",
      "어드벤처"
    ],
    "platform": [
      "Legacy Mobile Device"
    ],
    "releaseYear": 2004,
    "developer": "Webzen",
    "description": "This is flip phone game by SK Telecom and Widerthan.com released only in South Korea, 닷핵 사인 is a single player turn-based RPG game made for NATE mobil...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/cob19v.jpg",
    "tags": []
  },
  {
    "id": 487,
    "igdbId": 75567,
    "title": "Elyon",
    "titleKo": "Elyon",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2021,
    "developer": "Bluehole Studio",
    "description": "Elyon is an open-world action-combat MMORPG set in the continent of Harth, where the two sovereign realms, Vulpin and Ontari, are at war for the contr...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2ikp.jpg",
    "tags": [
      "액션",
      "판타지",
      "MMO"
    ]
  },
  {
    "id": 488,
    "igdbId": 116577,
    "title": "Tera: Reloaded",
    "titleKo": "Tera: Reloaded",
    "genre": [],
    "platform": [
      "PS4",
      "Xbox One"
    ],
    "releaseYear": 2019,
    "developer": "Bluehole Studio",
    "description": "undefined",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co1k4z.jpg",
    "tags": []
  },
  {
    "id": 489,
    "igdbId": 249096,
    "title": "Menma's TERA",
    "titleKo": "Menma's TERA",
    "genre": [
      "RPG",
      "어드벤처"
    ],
    "platform": [
      "PC"
    ],
    "releaseYear": 2021,
    "developer": "Menma Systems",
    "description": "Menma's TERA is an unofficial fork of the popular 2011 MMORPG game TERA, brought to you by the players.",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co6gru.jpg",
    "tags": [
      "액션",
      "판타지",
      "역사",
      "오픈월드",
      "MMO"
    ]
  },
  {
    "id": 490,
    "igdbId": 306976,
    "title": "Abyss of Dungeons",
    "titleKo": "Abyss of Dungeons",
    "genre": [
      "RPG"
    ],
    "platform": [
      "Mobile"
    ],
    "releaseYear": 2024,
    "developer": "Bluehole Studio",
    "description": "Abyss of Dungeons is a Fantasy Extraction RPG. Players will embark on a daring journey in this PvPvE experience where they will vanquish cunning adven...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9yua.jpg",
    "tags": [
      "판타지"
    ]
  },
  {
    "id": 491,
    "igdbId": 137939,
    "title": "Odin: Valhalla Rising",
    "titleKo": "Odin: Valhalla Rising",
    "genre": [
      "RPG",
      "액션",
      "어드벤처"
    ],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2021,
    "developer": "Lionheart Studio",
    "description": "ODIN: Valhalla Rising is an RPG game rooted in Nordic mythology, developed by Lionheart Studio and published by the South Korean company Kakao Games. ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co2t3k.jpg",
    "tags": [
      "액션",
      "판타지",
      "오픈월드",
      "싱글플레이",
      "멀티플레이"
    ]
  },
  {
    "id": 492,
    "igdbId": 297431,
    "title": "Limbus Company: Season 4 - Clear All Cathy",
    "titleKo": "Limbus Company: Season 4 - Clear All Cathy",
    "genre": [],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Project Moon",
    "description": "Season 4: Clear All Cathy is the fourth Season of Limbus Company.\n\nIt consists of the game's sixth main Story Chapter (Canto VI: The Heartbreaking), c...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co82tg.jpg",
    "tags": []
  },
  {
    "id": 493,
    "igdbId": 297432,
    "title": "Limbus Company: Season 3 - Bon Voyage",
    "titleKo": "Limbus Company: Season 3 - Bon Voyage",
    "genre": [],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Project Moon",
    "description": "Season 3: Bon Voyage is the third Season of Limbus Company.\n\nIt consists of the game's fifth Story Chapter (Canto V: The Evil Defining), focusing on I...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co82ti.jpg",
    "tags": []
  },
  {
    "id": 494,
    "igdbId": 297684,
    "title": "Limbus Company: Season 2 - Reminiscence",
    "titleKo": "Limbus Company: Season 2 - Reminiscence",
    "genre": [],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Project Moon",
    "description": "Season 2: Reminiscence, is the second Season of Limbus Company.\n\nIt consists of the game's fourth Story Chapter (Canto IV: The Unchanging), the second...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co833i.jpg",
    "tags": []
  },
  {
    "id": 495,
    "igdbId": 297685,
    "title": "Limbus Company: Season 1 - Orientation",
    "titleKo": "Limbus Company: Season 1 - Orientation",
    "genre": [],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2023,
    "developer": "Project Moon",
    "description": "Season 1: Orientation, is the first Season of Limbus Company, coinciding with the game's launch.\n\nIt consists of the game's Prologue and first three S...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co833p.jpg",
    "tags": []
  },
  {
    "id": 496,
    "igdbId": 319013,
    "title": "Limbus Company: Season 5 - Oblivion",
    "titleKo": "Limbus Company: Season 5 - Oblivion",
    "genre": [],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2024,
    "developer": "Project Moon",
    "description": "Season 5: Oblivion is the fifth Season of Limbus Company, released on October 10, 2024.\n\nIt consists of the game's seventh Story Chapter (Canto VII: T...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co8wno.jpg",
    "tags": []
  },
  {
    "id": 497,
    "igdbId": 341710,
    "title": "Limbus Company: Season 6 - Zàng Huā Yín",
    "titleKo": "Limbus Company: Season 6 - Zàng Huā Yín",
    "genre": [],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2025,
    "developer": "Project Moon",
    "description": "Season 6: Zàng Huā Yín, is the sixth Season of Limbus Company.\n\nIt consists of the game's eighth Story Chapter (Canto VIII: The Surrendered Witnessing...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co9qbx.jpg",
    "tags": []
  },
  {
    "id": 498,
    "igdbId": 377728,
    "title": "Limbus Company: Season 7 - Kumo no Ito / Aka no Ito",
    "titleKo": "Limbus Company: Season 7 - Kumo no Ito / Aka no Ito",
    "genre": [],
    "platform": [
      "Mobile",
      "PC"
    ],
    "releaseYear": 2025,
    "developer": "Project Moon",
    "description": "It consists of the game's ninth Story Chapter (Canto IX: The Unsevering), the seventh Mirror Dungeon and Line 6 of Refraction Railway, as well as the ...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/coaugk.jpg",
    "tags": []
  },
  {
    "id": 499,
    "igdbId": 116151,
    "title": "Hollow Knight: Collector's Edition",
    "titleKo": "Hollow Knight: Collector's Edition",
    "genre": [
      "플랫포머",
      "액션",
      "어드벤처",
      "인디"
    ],
    "platform": [
      "PS4",
      "PC",
      "Nintendo Switch"
    ],
    "releaseYear": 2019,
    "developer": "Team Cherry",
    "description": "A 2D metroidvania with an emphasis on close combat and exploration in which the player enters the once-prosperous now-bleak insect kingdom of Hallowne...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3dk6.jpg",
    "tags": [
      "액션",
      "판타지",
      "싱글플레이"
    ]
  },
  {
    "id": 500,
    "igdbId": 128651,
    "title": "Hungry Knight!",
    "titleKo": "Hungry Knight!",
    "genre": [
      "인디"
    ],
    "platform": [
      "Web browser"
    ],
    "releaseYear": 2014,
    "developer": "Team Cherry",
    "description": "Team Cherry presents to you Hungry Knight, a determined little adventurer with a big appetite. Fight your way through a strange wasteland, keep yourse...",
    "rating": 4,
    "reviewCount": 0,
    "imageUrl": "https://images.igdb.com/igdb/image/upload/t_cover_big/co3ytk.jpg",
    "tags": [
      "액션",
      "서바이벌",
      "싱글플레이"
    ]
  }
];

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

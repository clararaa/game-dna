---
title: Game DNA - Technical Architecture
phase: BMAD Phase 4 - Architect
version: 1.0
date: 2026-03-13
---

# Technical Architecture: Game DNA

## 1. 아키텍처 개요

### 시스템 아키텍처 다이어그램

```
┌──────────────────────────────────────────────────────────────────┐
│                        CLIENT (Browser)                          │
│  ┌─────────────────────────────────────────────────────────┐     │
│  │            Next.js 16 App (React 19 + RSC)              │     │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │     │
│  │  │   Home   │ │  Games   │ │ Profile  │ │Community │   │     │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘   │     │
│  │  ┌──────────┐ ┌──────────────────────────────────────┐  │     │
│  │  │Recommend │ │  Shared Components (Header, Cards)   │  │     │
│  │  └──────────┘ └──────────────────────────────────────┘  │     │
│  └─────────────────────────────────────────────────────────┘     │
└───────────────────────────┬──────────────────────────────────────┘
                            │ HTTPS
                            ▼
┌──────────────────────────────────────────────────────────────────┐
│                     NEXT.JS SERVER (Vercel)                       │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │                  API Routes (/api/*)                      │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐    │    │
│  │  │  /auth   │ │ /games   │ │/reviews  │ │  /dna    │    │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────┘    │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐                 │    │
│  │  │ /users   │ │ /posts   │ │/recommend│                 │    │
│  │  └──────────┘ └──────────┘ └──────────┘                 │    │
│  └──────────────────────────────────────────────────────────┘    │
│  ┌──────────────────────────────────────────────────────────┐    │
│  │               Server Actions & Middleware                 │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐                 │    │
│  │  │Auth Guard│ │Rate Limit│ │Validation│                 │    │
│  │  └──────────┘ └──────────┘ └──────────┘                 │    │
│  └──────────────────────────────────────────────────────────┘    │
└───────────┬──────────────┬──────────────┬────────────────────────┘
            │              │              │
            ▼              ▼              ▼
┌──────────────┐ ┌──────────────┐ ┌──────────────────┐
│  PostgreSQL  │ │    Redis     │ │  AI/ML Service   │
│  (Supabase)  │ │  (Upstash)   │ │  (Claude API)    │
│              │ │              │ │                  │
│ - Users      │ │ - Sessions   │ │ - DNA 분석       │
│ - Games      │ │ - Cache      │ │ - 추천 생성      │
│ - Reviews    │ │ - Rate Limit │ │ - 인사이트 생성   │
│ - Libraries  │ │              │ │                  │
│ - DNA        │ │              │ │                  │
│ - Posts      │ │              │ │                  │
│ - Follows    │ │              │ │                  │
└──────────────┘ └──────────────┘ └──────────────────┘
```

## 2. 기술 스택 결정

### Frontend (유지 + 확장)
| 기술 | 용도 | 선택 이유 |
|------|------|----------|
| **Next.js 16** | 프레임워크 | 이미 사용 중, RSC/SSR/SSG 지원 |
| **React 19** | UI 라이브러리 | 이미 사용 중, Server Components |
| **Tailwind CSS 4** | 스타일링 | 이미 사용 중, 빠른 개발 |
| **lucide-react** | 아이콘 | 이미 사용 중 |
| **Zustand** | 상태 관리 | 경량, React 19 호환, 심플 |
| **React Hook Form + Zod** | 폼/검증 | 타입 안전, 성능 우수 |
| **SWR** | 데이터 패칭 | Vercel 생태계, 캐싱 내장 |

### Backend (신규)
| 기술 | 용도 | 선택 이유 |
|------|------|----------|
| **Next.js API Routes** | API 서버 | 별도 서버 불필요, 풀스택 |
| **Next.js Server Actions** | 서버 뮤테이션 | RSC 네이티브, 폼 처리 최적 |
| **Supabase** | DB + Auth | PostgreSQL, 내장 인증, 실시간 |
| **Prisma** | ORM | 타입 안전, 마이그레이션, DX |
| **Upstash Redis** | 캐시/세션 | 서버리스 Redis, Vercel 통합 |

### AI/ML
| 기술 | 용도 | 선택 이유 |
|------|------|----------|
| **Claude API** | DNA 분석/인사이트 | 자연어 분석, 추천 사유 생성 |
| **Embeddings** | 게임 유사도 | 게임 태그/설명 벡터화 |
| **Supabase pgvector** | 벡터 검색 | PostgreSQL 내장, 별도 서비스 불필요 |

### 인프라
| 기술 | 용도 | 선택 이유 |
|------|------|----------|
| **Vercel** | 호스팅/배포 | Next.js 최적화, 자동 CI/CD |
| **Supabase** | BaaS | DB+Auth+Storage 올인원 |
| **Upstash** | 서버리스 캐시 | 사용량 기반 과금, Vercel 통합 |
| **Vercel Blob** | 이미지 저장 | 게임/아바타 이미지 |

## 3. 디렉토리 구조 (목표)

```
game-dna/
├── prisma/
│   ├── schema.prisma          # DB 스키마 정의
│   └── seed.ts                # 초기 데이터 시드
├── src/
│   ├── app/
│   │   ├── (auth)/            # 인증 관련 라우트 그룹
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── layout.tsx
│   │   ├── (main)/            # 메인 앱 라우트 그룹
│   │   │   ├── page.tsx       # Home
│   │   │   ├── games/
│   │   │   ├── recommend/
│   │   │   ├── community/
│   │   │   ├── profile/
│   │   │   └── layout.tsx
│   │   ├── api/               # API Routes
│   │   │   ├── auth/
│   │   │   ├── games/
│   │   │   ├── reviews/
│   │   │   ├── dna/
│   │   │   ├── users/
│   │   │   ├── posts/
│   │   │   └── recommend/
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                # 범용 UI 컴포넌트
│   │   │   ├── Button.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── ...
│   │   ├── game/              # 게임 관련 컴포넌트
│   │   │   ├── GameCard.tsx
│   │   │   ├── GameGrid.tsx
│   │   │   └── GameFilter.tsx
│   │   ├── dna/               # DNA 관련 컴포넌트
│   │   │   ├── DnaChart.tsx
│   │   │   ├── DnaCard.tsx
│   │   │   └── DnaAnalyzer.tsx
│   │   ├── review/            # 리뷰 관련 컴포넌트
│   │   │   ├── ReviewCard.tsx
│   │   │   ├── ReviewForm.tsx
│   │   │   └── StarRating.tsx
│   │   └── layout/            # 레이아웃 컴포넌트
│   │       ├── Header.tsx
│   │       └── Footer.tsx
│   ├── lib/                   # 유틸리티 & 설정
│   │   ├── db.ts              # Prisma 클라이언트
│   │   ├── auth.ts            # Supabase Auth 설정
│   │   ├── redis.ts           # Upstash Redis
│   │   ├── ai.ts              # Claude API 클라이언트
│   │   └── utils.ts           # 헬퍼 함수
│   ├── actions/               # Server Actions
│   │   ├── auth.ts
│   │   ├── reviews.ts
│   │   ├── library.ts
│   │   ├── dna.ts
│   │   └── posts.ts
│   ├── hooks/                 # Custom Hooks
│   │   ├── useAuth.ts
│   │   ├── useDna.ts
│   │   └── useLibrary.ts
│   ├── store/                 # Zustand Store
│   │   ├── auth-store.ts
│   │   └── ui-store.ts
│   └── types/                 # TypeScript 타입
│       ├── game.ts
│       ├── user.ts
│       ├── review.ts
│       └── dna.ts
├── public/
├── docs/bmad/                 # BMAD 문서
└── tests/                     # 테스트
    ├── unit/
    └── e2e/
```

## 4. 데이터베이스 스키마 (Prisma)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  nickname      String    @unique
  avatarUrl     String?
  level         Int       @default(1)
  dnaType       String?
  dnaDescription String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  reviews       Review[]
  library       UserLibrary[]
  dnaAnalyses   DnaAnalysis[]
  posts         Post[]
  comments      Comment[]
  followers     Follow[]  @relation("Following")
  following     Follow[]  @relation("Follower")
}

model Game {
  id          Int      @id @default(autoincrement())
  title       String
  titleKo     String
  description String
  genres      String[]
  platforms   String[]
  tags        String[]
  developer   String
  releaseYear Int
  imageUrl    String
  avgRating   Float    @default(0)
  reviewCount Int      @default(0)
  createdAt   DateTime @default(now())

  reviews     Review[]
  libraries   UserLibrary[]

  @@index([genres])
  @@index([platforms])
}

model Review {
  id        Int      @id @default(autoincrement())
  userId    String
  gameId    Int
  rating    Int      // 1-5
  content   String
  playtime  String?
  likes     Int      @default(0)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  user      User     @relation(fields: [userId], references: [id])
  game      Game     @relation(fields: [gameId], references: [id])

  @@unique([userId, gameId])
  @@index([gameId])
}

model UserLibrary {
  id        Int      @id @default(autoincrement())
  userId    String
  gameId    Int
  status    String   // playing, completed, wishlist, dropped
  addedAt   DateTime @default(now())

  user      User     @relation(fields: [userId], references: [id])
  game      Game     @relation(fields: [gameId], references: [id])

  @@unique([userId, gameId])
}

model DnaAnalysis {
  id              Int      @id @default(autoincrement())
  userId          String
  dnaType         String   // CH, ST, EX, SP, HG, SG
  dnaScores       Json     // { challenger: 95, storyteller: 30, ... }
  genrePreferences Json    // { action: 45, rpg: 30, ... }
  playStyleTags   String[]
  insights        String[]
  analyzedAt      DateTime @default(now())

  user            User     @relation(fields: [userId], references: [id])

  @@index([userId])
}

model Post {
  id           Int      @id @default(autoincrement())
  userId       String
  title        String
  content      String
  category     String   // discussion, recommend, recruit
  likes        Int      @default(0)
  commentCount Int      @default(0)
  isHot        Boolean  @default(false)
  createdAt    DateTime @default(now())

  user         User     @relation(fields: [userId], references: [id])
  comments     Comment[]
}

model Comment {
  id        Int      @id @default(autoincrement())
  postId    Int
  userId    String
  content   String
  likes     Int      @default(0)
  createdAt DateTime @default(now())

  post      Post     @relation(fields: [postId], references: [id])
  user      User     @relation(fields: [userId], references: [id])
}

model Follow {
  id          Int      @id @default(autoincrement())
  followerId  String
  followingId String
  createdAt   DateTime @default(now())

  follower    User     @relation("Follower", fields: [followerId], references: [id])
  following   User     @relation("Following", fields: [followingId], references: [id])

  @@unique([followerId, followingId])
}
```

## 5. API 설계

### Authentication
```
POST   /api/auth/register     # 회원가입
POST   /api/auth/login        # 로그인
POST   /api/auth/logout       # 로그아웃
GET    /api/auth/me           # 현재 사용자 정보
```

### Games
```
GET    /api/games              # 게임 목록 (필터, 페이지네이션)
GET    /api/games/:id          # 게임 상세
GET    /api/games/:id/reviews  # 게임별 리뷰 목록
GET    /api/games/search       # 게임 검색
```

### Reviews
```
POST   /api/reviews            # 리뷰 작성
PUT    /api/reviews/:id        # 리뷰 수정
DELETE /api/reviews/:id        # 리뷰 삭제
POST   /api/reviews/:id/like   # 리뷰 좋아요
```

### DNA
```
POST   /api/dna/analyze        # DNA 분석 실행
GET    /api/dna/result         # 최신 DNA 결과 조회
GET    /api/dna/history        # DNA 분석 히스토리
```

### Recommend
```
GET    /api/recommend          # AI 맞춤 추천 조회
POST   /api/recommend/refresh  # 추천 새로고침
POST   /api/recommend/feedback # 추천 피드백
```

### Users
```
GET    /api/users/:id          # 유저 프로필
GET    /api/users/:id/library  # 유저 라이브러리
PUT    /api/users/me           # 프로필 수정
```

### Community
```
GET    /api/community/matches  # DNA 매칭 유저 목록
POST   /api/community/follow   # 팔로우
DELETE /api/community/follow    # 언팔로우
GET    /api/posts              # 게시글 목록
POST   /api/posts              # 게시글 작성
GET    /api/posts/:id          # 게시글 상세
POST   /api/posts/:id/comments # 댓글 작성
```

## 6. AI/DNA 분석 아키텍처

```
┌──────────────────────────────────────────────────┐
│              DNA Analysis Pipeline                │
├──────────────────────────────────────────────────┤
│                                                   │
│  1. 데이터 수집                                     │
│     ├─ 사용자 게임 라이브러리 조회                    │
│     ├─ 각 게임의 별점/리뷰 수집                      │
│     └─ 게임 메타데이터 (장르, 태그) 조회              │
│                                                   │
│  2. 규칙 기반 분석 (서버사이드)                       │
│     ├─ 장르 가중 점수 = Σ(별점 × 장르 가중치)        │
│     ├─ 플레이스타일 태그 빈도 분석                    │
│     └─ 6개 DNA 타입별 점수 계산                      │
│                                                   │
│  3. LLM 인사이트 생성 (Claude API)                   │
│     ├─ 입력: DNA 점수, 장르 비율, 상위 게임/태그      │
│     ├─ 프롬프트: "이 게이머의 DNA를 분석해주세요"      │
│     └─ 출력: DNA 설명, 인사이트 4개, 플레이스타일      │
│                                                   │
│  4. 추천 생성                                       │
│     ├─ DNA 타입 + 장르 선호도 기반 게임 필터링         │
│     ├─ 벡터 유사도로 미플레이 게임 중 매칭             │
│     └─ Claude API로 추천 사유 생성                   │
│                                                   │
│  5. 결과 저장 및 반환                                │
│     ├─ DnaAnalysis 테이블 저장                       │
│     ├─ User.dnaType 업데이트                         │
│     └─ 클라이언트에 결과 반환                         │
│                                                   │
└──────────────────────────────────────────────────┘
```

## 7. 보안 아키텍처

### 인증 플로우 (Supabase Auth)
```
[Client] → Supabase Auth SDK → [Supabase]
                                    ↓
                              JWT 발급
                                    ↓
[Client] → JWT in Cookie → [Next.js Middleware]
                                    ↓
                            세션 검증 → API Route 실행
```

### 보안 계층
1. **Middleware**: 모든 /api/* 요청에 인증 검사
2. **Rate Limiting**: Upstash Rate Limit (IP + User 기반)
3. **Input Validation**: Zod 스키마로 모든 입력 검증
4. **CSRF Protection**: Next.js 내장 + SameSite Cookie
5. **SQL Injection**: Prisma ORM 사용 (파라미터화 쿼리)

## 8. 성능 최적화 전략

| 영역 | 전략 | 구현 |
|------|------|------|
| SSR/SSG | 게임 목록/상세 → ISR (1시간) | `revalidate: 3600` |
| 이미지 | Next.js Image 최적화 | `next/image` + Vercel Blob |
| API 캐싱 | 자주 조회되는 데이터 캐싱 | Upstash Redis (TTL) |
| DB 쿼리 | 인덱싱 + 쿼리 최적화 | Prisma index, select |
| 번들 | 코드 스플리팅 + 트리 쉐이킹 | Next.js 자동 + dynamic import |
| DNA 분석 | 백그라운드 처리 | Server Action + Streaming |

## 9. 배포 아키텍처

```
┌─────────────┐     ┌─────────────┐     ┌──────────────┐
│   GitHub    │────→│   Vercel    │────→│  Production  │
│  (Source)   │ CI  │   (Build)   │ CD  │   (Edge)     │
└─────────────┘     └─────────────┘     └──────────────┘
                          │
                    ┌─────┼─────┐
                    ▼     ▼     ▼
              ┌────────┐ ┌──┐ ┌────────┐
              │Supabase│ │R │ │ Vercel │
              │(DB+Auth│ │e │ │  Blob  │
              │+Vector)│ │d │ │(Images)│
              └────────┘ │is│ └────────┘
                         └──┘
환경:
- Production: main 브랜치 자동 배포
- Preview: PR별 프리뷰 배포
- Development: 로컬 개발 환경
```

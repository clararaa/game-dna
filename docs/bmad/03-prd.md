---
title: Game DNA - Product Requirements Document
phase: BMAD Phase 3 - PRD
version: 1.0
date: 2026-03-13
---

# PRD: Game DNA

## 1. 제품 비전

**"모든 게이머가 자신만의 DNA를 발견하고, 완벽한 다음 게임을 만나는 플랫폼"**

## 2. 사용자 흐름 (User Flows)

### Flow 1: 신규 유저 온보딩 → DNA 분석
```
회원가입 → 플레이한 게임 5개+ 선택 → 각 게임 별점 평가
    → AI DNA 분석 실행 → DNA 타입 결과 확인 → DNA 카드 공유(선택)
    → 맞춤 추천 게임 리스트 확인
```

### Flow 2: 게임 탐색 → 리뷰 작성
```
게임 목록 브라우징 → 필터/검색으로 게임 찾기
    → 게임 상세 페이지 진입 → 리뷰 확인 (DNA 일치도 표시)
    → 리뷰 작성 (별점 + 텍스트) → 라이브러리에 추가
```

### Flow 3: 커뮤니티 → DNA 매칭
```
커뮤니티 진입 → DNA 유사도 기반 유저 리스트 확인
    → 유저 프로필 확인 → 팔로우 → 게시판 활동
```

### Flow 4: 재방문 → DNA 업데이트
```
새 리뷰 작성/게임 추가 → DNA 재분석 알림
    → DNA 변화 확인 → 업데이트된 추천 확인
```

## 3. 기능 요구사항 (Functional Requirements)

### FR-1: 인증 시스템
| ID | 요구사항 | 우선순위 | 상태 |
|----|----------|---------|------|
| FR-1.1 | 이메일/비밀번호 회원가입 | P0 | 미구현 |
| FR-1.2 | 소셜 로그인 (Google, Discord, Kakao) | P1 | 미구현 |
| FR-1.3 | 프로필 설정 (닉네임, 아바타) | P0 | UI만 |
| FR-1.4 | 비밀번호 재설정 | P1 | 미구현 |
| FR-1.5 | 세션 관리 및 로그아웃 | P0 | 미구현 |

### FR-2: 게임 데이터베이스
| ID | 요구사항 | 우선순위 | 상태 |
|----|----------|---------|------|
| FR-2.1 | 게임 CRUD (관리자) | P0 | 하드코딩 |
| FR-2.2 | 게임 목록 조회 (페이지네이션) | P0 | 부분 구현 |
| FR-2.3 | 게임 검색 (제목, 개발사) | P0 | 프론트만 |
| FR-2.4 | 장르/플랫폼/평점 필터링 | P0 | 프론트만 |
| FR-2.5 | 게임 상세 정보 조회 | P0 | 프론트만 |
| FR-2.6 | 게임 이미지 관리 | P1 | Unsplash URL |
| FR-2.7 | 외부 API 연동 (IGDB/RAWG) | P1 | 미구현 |

### FR-3: 리뷰 시스템
| ID | 요구사항 | 우선순위 | 상태 |
|----|----------|---------|------|
| FR-3.1 | 리뷰 작성 (별점 1-5 + 텍스트) | P0 | UI만 |
| FR-3.2 | 리뷰 수정/삭제 | P0 | 미구현 |
| FR-3.3 | 리뷰 좋아요 | P1 | UI만 |
| FR-3.4 | 게임별 리뷰 목록 | P0 | 하드코딩 |
| FR-3.5 | 리뷰에 DNA 일치도 표시 | P1 | 하드코딩 |
| FR-3.6 | 리뷰 신고 기능 | P2 | 미구현 |

### FR-4: DNA 분석 엔진
| ID | 요구사항 | 우선순위 | 상태 |
|----|----------|---------|------|
| FR-4.1 | 게임 라이브러리 기반 DNA 분석 | P0 | 하드코딩 |
| FR-4.2 | 6가지 DNA 타입 분류 알고리즘 | P0 | 미구현 |
| FR-4.3 | 장르 선호도 비율 계산 | P0 | 하드코딩 |
| FR-4.4 | 플레이 스타일 태그 추출 | P1 | 하드코딩 |
| FR-4.5 | DNA 인사이트 텍스트 생성 | P1 | 하드코딩 |
| FR-4.6 | DNA 변화 추적 (히스토리) | P2 | 미구현 |
| FR-4.7 | DNA 분석 결과 카드 이미지 생성 | P1 | 미구현 |

### FR-5: AI 추천 시스템
| ID | 요구사항 | 우선순위 | 상태 |
|----|----------|---------|------|
| FR-5.1 | DNA 기반 게임 추천 (Top 6) | P0 | 하드코딩 |
| FR-5.2 | 추천 사유 텍스트 생성 | P0 | 하드코딩 |
| FR-5.3 | DNA 매치율 계산 | P0 | 하드코딩 |
| FR-5.4 | 유사 게임 추천 (게임 상세) | P1 | 장르 매칭만 |
| FR-5.5 | 추천 새로고침/재분석 | P1 | UI만 |
| FR-5.6 | 추천 피드백 (좋아요/관심없음) | P2 | 미구현 |

### FR-6: 사용자 프로필 & 라이브러리
| ID | 요구사항 | 우선순위 | 상태 |
|----|----------|---------|------|
| FR-6.1 | 프로필 페이지 (DNA 타입, 통계) | P0 | 하드코딩 |
| FR-6.2 | 게임 라이브러리 CRUD | P0 | UI만 |
| FR-6.3 | 게임 상태 관리 (플레이중/완료/위시) | P0 | UI만 |
| FR-6.4 | 내 리뷰 목록 | P0 | 하드코딩 |
| FR-6.5 | DNA 분석 탭 | P0 | 하드코딩 |
| FR-6.6 | 프로필 공개/비공개 설정 | P2 | 미구현 |

### FR-7: 커뮤니티
| ID | 요구사항 | 우선순위 | 상태 |
|----|----------|---------|------|
| FR-7.1 | DNA 매칭 유저 리스트 | P1 | 하드코딩 |
| FR-7.2 | 팔로우/언팔로우 | P1 | UI만 |
| FR-7.3 | 게시판 CRUD | P1 | 하드코딩 |
| FR-7.4 | 게시판 카테고리 필터 | P1 | UI만 |
| FR-7.5 | 게시글 댓글 | P2 | 미구현 |
| FR-7.6 | 게시글 좋아요 | P2 | UI만 |

## 4. 비기능 요구사항 (Non-Functional Requirements)

### NFR-1: 성능
- 페이지 로딩: FCP < 1.5초, LCP < 2.5초
- API 응답: P95 < 500ms
- DNA 분석 처리: < 10초

### NFR-2: 확장성
- 동시 접속 1,000명 지원 (MVP)
- 게임 데이터 10,000개+ 처리
- 수평 확장 가능한 아키텍처

### NFR-3: 보안
- 비밀번호 bcrypt 해싱
- JWT 기반 인증
- CSRF/XSS 방어
- Rate limiting (API)

### NFR-4: 접근성
- WCAG 2.1 AA 준수
- 키보드 네비게이션
- 스크린 리더 호환

### NFR-5: SEO
- SSR/SSG 활용 (Next.js)
- Open Graph 메타태그
- 구조화된 데이터 (JSON-LD)

## 5. DNA 타입 시스템 설계

### 6가지 DNA 아키타입

| DNA 타입 | 코드 | 핵심 특성 | 선호 장르 | 대표 게임 |
|----------|------|----------|----------|----------|
| 도전자 (Challenger) | CH | 높은 난이도, 성취감 | 액션, 소울라이크 | Elden Ring |
| 이야기꾼 (Storyteller) | ST | 서사, 캐릭터, 선택지 | RPG, 어드벤처 | Baldur's Gate 3 |
| 탐험가 (Explorer) | EX | 오픈월드, 발견 | 오픈월드, 샌드박스 | Zelda: TotK |
| 사교가 (Social) | SP | 협동, 멀티플레이 | 협동, MMO | Monster Hunter |
| 치유사 (Healer) | HG | 편안함, 힐링 | 시뮬레이션, 인디 | Stardew Valley |
| 전략가 (Strategist) | SG | 전략, 계획 | 전략, 턴제 | Persona 5 |

### DNA 분석 알고리즘 (제안)
```
입력: 사용자의 게임 라이브러리 + 별점 + 리뷰 텍스트

Step 1: 장르 가중 점수 계산
  - 각 게임의 장르에 별점 가중치 적용
  - 장르별 총 점수 및 비율 산출

Step 2: 태그 기반 플레이스타일 추출
  - 높은 평점 게임의 태그 빈도 분석
  - 상위 태그를 플레이스타일로 추출

Step 3: DNA 타입 매칭
  - 6개 DNA 아키타입별 점수 계산
  - 가장 높은 점수의 타입을 주 DNA로 결정
  - 2순위를 부 DNA로 표시

Step 4: 인사이트 생성
  - LLM 기반 자연어 분석 결과 생성
  - 왜 이 DNA 타입인지 설명

출력: DNA 타입, 장르 비율, 플레이스타일 태그, 인사이트 텍스트
```

## 6. 데이터 모델 (핵심)

### User
```
- id, email, password_hash, nickname, avatar_url
- dna_type, dna_description, level
- created_at, updated_at
```

### Game
```
- id, title, title_ko, description
- genres[], platforms[], tags[]
- developer, release_year, image_url
- avg_rating, review_count
```

### Review
```
- id, user_id, game_id
- rating (1-5), content, playtime
- likes_count, created_at
```

### UserLibrary
```
- id, user_id, game_id
- status (playing/completed/wishlist/dropped)
- added_at
```

### DnaAnalysis
```
- id, user_id
- dna_type, dna_scores{}, genre_preferences{}
- play_style_tags[], insights[]
- analyzed_at
```

### Follow
```
- follower_id, following_id, created_at
```

### Post
```
- id, user_id, title, content
- category (discussion/recommend/recruit)
- likes_count, comment_count
- created_at
```

---
title: Game DNA - Epic & Story Breakdown
phase: BMAD Phase 5 - Developer
version: 1.0
date: 2026-03-13
---

# Epic & Story Breakdown: Game DNA

## 전체 로드맵 요약

```
Sprint 1-2  │ Epic 1: 프로젝트 기반 & 인증 ─────────── 기초 인프라
Sprint 3-4  │ Epic 2: 게임 데이터베이스 ──────────────── 핵심 데이터
Sprint 5-6  │ Epic 3: 리뷰 시스템 ───────────────────── 사용자 인터랙션
Sprint 7-8  │ Epic 4: DNA 분석 엔진 ─────────────────── 핵심 가치
Sprint 9-10 │ Epic 5: AI 추천 시스템 ────────────────── MVP 완성
Sprint 11-12│ Epic 6: 커뮤니티 & 소셜 ──────────────── Phase 2
```

---

## Epic 1: 프로젝트 기반 구축 & 인증 시스템

> **목표**: 개발 인프라 설정 및 사용자 인증 구현
> **Sprint**: 1-2 (2주)

### Story 1.1: 개발 환경 설정
**As a** 개발자
**I want** 프로젝트 인프라가 구성되길
**So that** 안정적으로 개발을 시작할 수 있다

**Tasks:**
- [ ] Supabase 프로젝트 생성 및 연결
- [ ] Prisma 설치 및 스키마 작성
- [ ] Upstash Redis 설정
- [ ] 환경 변수 설정 (.env.local)
- [ ] Vercel 프로젝트 연결 및 자동 배포 설정
- [ ] ESLint + Prettier 규칙 통일
- [ ] 디렉토리 구조 리팩토링 (컴포넌트 분류)

**Acceptance Criteria:**
- `npm run dev`로 로컬 개발 환경 실행
- `git push`시 Vercel 자동 배포
- Prisma DB 마이그레이션 성공
- Redis 연결 확인

---

### Story 1.2: 회원가입 & 로그인
**As a** 신규 사용자
**I want** 계정을 생성하고 로그인하길
**So that** 내 게임 DNA를 저장하고 관리할 수 있다

**Tasks:**
- [ ] Supabase Auth 설정 (이메일/비밀번호)
- [ ] `/login` 페이지 구현 (UI + 로직)
- [ ] `/register` 페이지 구현 (닉네임 설정 포함)
- [ ] Next.js Middleware 인증 가드 구현
- [ ] 로그인/로그아웃 상태 관리 (Zustand + Cookie)
- [ ] Header 컴포넌트 인증 상태 반영 (로그인/아바타)
- [ ] 보호된 라우트 리다이렉트 처리

**Acceptance Criteria:**
- 이메일/비밀번호로 회원가입 후 자동 로그인
- 로그인 상태에서 Header에 아바타 표시
- 비로그인 시 /profile, /recommend 접근하면 /login으로 리다이렉트
- 로그아웃 시 상태 초기화

---

### Story 1.3: 소셜 로그인 (선택)
**As a** 사용자
**I want** Google/Discord/Kakao로 빠르게 가입하길
**So that** 별도 비밀번호 없이 편리하게 이용할 수 있다

**Tasks:**
- [ ] Supabase Google OAuth 설정
- [ ] Supabase Discord OAuth 설정
- [ ] Supabase Kakao OAuth 설정
- [ ] 로그인 페이지에 소셜 버튼 추가
- [ ] 소셜 로그인 후 닉네임 설정 플로우

**Priority:** P1 (MVP 후)

---

## Epic 2: 게임 데이터베이스 구축

> **목표**: 하드코딩된 게임 데이터를 실제 DB로 마이그레이션
> **Sprint**: 3-4 (2주)

### Story 2.1: 게임 데이터 마이그레이션
**As a** 시스템
**I want** 게임 데이터가 DB에 저장되길
**So that** CRUD 및 검색이 가능하다

**Tasks:**
- [ ] Game 모델 Prisma 마이그레이션
- [ ] 기존 12개 게임 데이터 시드 스크립트 작성
- [ ] 게임 이미지를 Vercel Blob에 업로드
- [ ] IGDB/RAWG API 연동 조사 (향후 확장용)
- [ ] 게임 데이터 관리용 Admin API (기본 CRUD)

**Acceptance Criteria:**
- 12개 게임 데이터 DB에 저장 확인
- 이미지 URL이 Vercel Blob 경로로 변경

---

### Story 2.2: 게임 목록 API 연동
**As a** 사용자
**I want** 게임 목록을 서버에서 불러오길
**So that** 실시간 데이터로 게임을 탐색할 수 있다

**Tasks:**
- [ ] `GET /api/games` API 구현 (필터, 정렬, 페이지네이션)
- [ ] `GET /api/games/:id` API 구현
- [ ] `GET /api/games/search` API 구현
- [ ] `/games` 페이지를 API 연동으로 전환
- [ ] `/games/[id]` 페이지를 API 연동으로 전환
- [ ] ISR 적용 (게임 상세 페이지)
- [ ] Redis 캐싱 적용 (게임 목록)
- [ ] 로딩 상태 (Skeleton UI) 추가

**Acceptance Criteria:**
- 게임 목록에서 필터/검색/정렬이 API 기반으로 작동
- 게임 상세 페이지가 ISR로 렌더링
- 캐시된 데이터로 빠른 응답 (< 200ms)

---

### Story 2.3: 홈페이지 API 연동
**As a** 방문자
**I want** 홈페이지에서 실시간 데이터를 보길
**So that** 최신 인기 게임과 리뷰를 확인할 수 있다

**Tasks:**
- [ ] 홈 인기 게임 섹션을 API 데이터로 전환
- [ ] 홈 최신 리뷰 섹션을 API 데이터로 전환
- [ ] 통계 카운터를 실제 DB 카운트로 전환
- [ ] 홈페이지 SSG + 주기적 재검증 적용

**Acceptance Criteria:**
- 홈페이지 데이터가 DB에서 실시간 반영
- 통계 수치가 실제 데이터 기반

---

## Epic 3: 리뷰 시스템

> **목표**: 사용자가 게임에 리뷰를 작성/관리할 수 있음
> **Sprint**: 5-6 (2주)

### Story 3.1: 리뷰 CRUD
**As a** 로그인 사용자
**I want** 게임에 리뷰를 작성하고 관리하길
**So that** 내 게임 경험을 기록하고 공유할 수 있다

**Tasks:**
- [ ] Review 모델 Prisma 마이그레이션
- [ ] `POST /api/reviews` Server Action 구현
- [ ] `PUT /api/reviews/:id` Server Action 구현
- [ ] `DELETE /api/reviews/:id` Server Action 구현
- [ ] 게임 상세의 리뷰 작성 폼을 실제 동작하도록 연결
- [ ] 리뷰 작성 시 Zod 검증 (별점 1-5, 텍스트 10자+)
- [ ] 리뷰 작성 후 게임 avgRating/reviewCount 자동 갱신
- [ ] 중복 리뷰 방지 (게임당 1리뷰)
- [ ] 내 리뷰 수정/삭제 UI 추가
- [ ] 낙관적 업데이트 (Optimistic UI)

**Acceptance Criteria:**
- 리뷰 작성 시 즉시 목록에 반영
- 같은 게임에 중복 리뷰 시 에러 메시지
- 리뷰 삭제 시 게임 평점 자동 재계산
- 본인 리뷰만 수정/삭제 가능

---

### Story 3.2: 리뷰 좋아요 & 정렬
**As a** 사용자
**I want** 유용한 리뷰에 좋아요를 누르길
**So that** 좋은 리뷰가 상단에 노출된다

**Tasks:**
- [ ] `POST /api/reviews/:id/like` API 구현
- [ ] 좋아요 중복 방지 (토글 방식)
- [ ] 리뷰 정렬 옵션 추가 (최신순, 좋아요순, 높은평점순)
- [ ] 좋아요 낙관적 업데이트

**Acceptance Criteria:**
- 좋아요 토글 작동 (누르면 +1, 다시 누르면 -1)
- 정렬 옵션 변경 시 리뷰 목록 재정렬

---

### Story 3.3: 라이브러리 관리
**As a** 사용자
**I want** 게임을 내 라이브러리에 추가하고 상태를 관리하길
**So that** 플레이 이력을 추적할 수 있다

**Tasks:**
- [ ] UserLibrary 모델 마이그레이션
- [ ] 게임 상세의 "라이브러리 추가" 버튼 동작 연결
- [ ] 상태 선택 UI (플레이 중/완료/위시리스트/중단)
- [ ] `/profile` 라이브러리 탭을 실제 데이터로 전환
- [ ] 라이브러리 상태 변경 기능
- [ ] 라이브러리에서 게임 제거 기능

**Acceptance Criteria:**
- 게임 추가 시 프로필 라이브러리에 즉시 반영
- 상태 변경이 실시간 반영
- 리뷰 작성 시 자동으로 라이브러리 추가 (완료 상태)

---

## Epic 4: DNA 분석 엔진

> **목표**: AI 기반 실제 DNA 분석 기능 구현 (핵심 가치)
> **Sprint**: 7-8 (2주)

### Story 4.1: DNA 분석 알고리즘 구현
**As a** 사용자
**I want** 내 게임 라이브러리를 기반으로 DNA를 분석받길
**So that** 나의 게이머 성향을 정확히 알 수 있다

**Tasks:**
- [ ] DnaAnalysis 모델 마이그레이션
- [ ] DNA 점수 계산 로직 구현 (서버사이드)
  - 장르 가중 점수 = Σ(게임별 평점 × 장르 가중치)
  - 6개 DNA 타입별 매핑 규칙 정의
  - 타입별 점수 정규화 (0-100)
- [ ] 장르 선호도 비율 계산 로직
- [ ] 플레이스타일 태그 추출 로직
- [ ] `POST /api/dna/analyze` Server Action 구현
- [ ] 최소 게임 수 검증 (5개 이상)

**Acceptance Criteria:**
- 라이브러리에 5개+ 게임이 있을 때 분석 가능
- 분석 결과가 사용자의 실제 취향을 반영
- DNA 타입이 6가지 중 하나로 분류

---

### Story 4.2: LLM 기반 인사이트 생성
**As a** 사용자
**I want** AI가 내 DNA를 자연어로 설명해주길
**So that** 왜 이 DNA 타입인지 이해할 수 있다

**Tasks:**
- [ ] Claude API 클라이언트 설정
- [ ] DNA 인사이트 생성 프롬프트 설계
  - 입력: DNA 점수, 장르 비율, 상위 게임, 태그
  - 출력: DNA 설명(1문장), 인사이트(4개), 부가 태그
- [ ] 프롬프트 테스트 및 품질 튜닝
- [ ] API 응답 스트리밍 처리
- [ ] 인사이트 결과 DB 저장

**Acceptance Criteria:**
- AI가 생성한 인사이트가 자연스럽고 개인화됨
- "맞다!"는 느낌을 주는 분석 결과
- 스트리밍으로 점진적 표시

---

### Story 4.3: DNA 분석 UI 연동
**As a** 사용자
**I want** DNA 분석 과정과 결과를 시각적으로 확인하길
**So that** 재미있고 몰입감 있는 경험을 한다

**Tasks:**
- [ ] `/recommend` 분석 진행 UI를 실제 API 호출로 연결
- [ ] 분석 진행 상태 실시간 업데이트 (스트리밍)
- [ ] `/profile` DNA 분석 탭을 실제 데이터로 전환
- [ ] DNA 재분석 기능 ("다시 분석" 버튼 동작)
- [ ] DNA 결과 카드 공유 기능 (이미지 생성)
- [ ] DNA 분석 히스토리 조회

**Acceptance Criteria:**
- 분석 진행률이 실제 처리 상태를 반영
- 결과 페이지에 실제 분석 데이터 표시
- 재분석 시 이전 결과와 비교 가능

---

## Epic 5: AI 맞춤 추천 시스템

> **목표**: DNA 기반 개인화 게임 추천 구현
> **Sprint**: 9-10 (2주)

### Story 5.1: 추천 알고리즘 구현
**As a** 사용자
**I want** 내 DNA에 맞는 게임을 추천받길
**So that** 취향에 맞는 새로운 게임을 발견할 수 있다

**Tasks:**
- [ ] 추천 스코어링 알고리즘 구현
  - DNA 타입별 장르 가중치 매트릭스
  - 이미 플레이한 게임 제외
  - 장르 선호도 + 태그 매칭 + 평점 가중
- [ ] 매치율 계산 로직 (0-100%)
- [ ] `GET /api/recommend` API 구현
- [ ] Claude API로 추천 사유 생성 (게임별 3개)
- [ ] 추천 결과 캐싱 (Redis, 24시간)

**Acceptance Criteria:**
- 최소 6개 게임 추천 (매치율 내림차순)
- 각 추천에 3개의 구체적 추천 사유
- 이미 플레이한 게임은 추천에서 제외
- 추천 새로고침 시 다른 결과 가능

---

### Story 5.2: 추천 페이지 연동
**As a** 사용자
**I want** 추천 결과를 보기 좋게 확인하길
**So that** 쉽게 다음 게임을 선택할 수 있다

**Tasks:**
- [ ] `/recommend` 결과 화면을 실제 API 데이터로 전환
- [ ] 추천 게임 클릭 시 게임 상세로 이동
- [ ] "라이브러리에 추가" 빠른 액션 버튼
- [ ] 추천 피드백 (관심있음/관심없음) UI + API
- [ ] 추천 새로고침 버튼 동작 연결

**Acceptance Criteria:**
- 실제 DNA 기반 추천 결과 표시
- 추천 게임에서 게임 상세로 원활한 네비게이션
- 피드백 반영하여 다음 추천에 활용

---

### Story 5.3: 유사 게임 추천 개선
**As a** 사용자
**I want** 게임 상세에서 비슷한 게임을 추천받길
**So that** 관심 게임과 유사한 게임을 찾을 수 있다

**Tasks:**
- [ ] 유사 게임 알고리즘 개선 (태그 + 장르 복합 매칭)
- [ ] 게임 상세 사이드바의 유사 게임을 API로 전환
- [ ] "이 게임을 좋아한 사람들이 좋아하는" 협업 필터링 (향후)

**Acceptance Criteria:**
- 유사 게임이 장르 + 태그 기반으로 정확하게 표시
- 현재 보고 있는 게임은 유사 게임에서 제외

---

## Epic 6: 커뮤니티 & 소셜 기능

> **목표**: DNA 매칭 커뮤니티 및 소셜 기능 구현
> **Sprint**: 11-12 (2주)

### Story 6.1: DNA 매칭
**As a** 사용자
**I want** 나와 DNA가 비슷한 게이머를 찾길
**So that** 취향이 맞는 사람과 교류할 수 있다

**Tasks:**
- [ ] DNA 유사도 계산 알고리즘 (코사인 유사도)
- [ ] `GET /api/community/matches` API 구현
- [ ] `/community` DNA 매칭 탭을 실제 데이터로 전환
- [ ] 매칭 유저 프로필 미리보기
- [ ] 매칭 결과 페이지네이션

**Acceptance Criteria:**
- DNA 유사도 순으로 유저 리스트 표시
- 유사도 퍼센트가 실제 DNA 비교 기반

---

### Story 6.2: 팔로우 시스템
**As a** 사용자
**I want** 관심 있는 게이머를 팔로우하길
**So that** 그들의 활동을 추적할 수 있다

**Tasks:**
- [ ] Follow 모델 마이그레이션
- [ ] `POST /api/community/follow` API 구현 (토글)
- [ ] 팔로우/언팔로우 버튼 동작 연결
- [ ] 프로필에 팔로워/팔로잉 카운트 표시
- [ ] 팔로우 상태 실시간 반영

**Acceptance Criteria:**
- 팔로우 버튼 토글 작동
- 프로필에 정확한 팔로워/팔로잉 수 표시

---

### Story 6.3: 게시판
**As a** 사용자
**I want** 게시판에서 게임에 대해 토론하길
**So that** 게임 관련 정보를 교환할 수 있다

**Tasks:**
- [ ] Post, Comment 모델 마이그레이션
- [ ] `POST /api/posts` Server Action 구현
- [ ] `GET /api/posts` API 구현 (카테고리 필터, 페이지네이션)
- [ ] 게시글 상세 + 댓글 페이지 구현
- [ ] 게시글 작성 페이지/모달 구현
- [ ] 카테고리 필터 동작 연결
- [ ] 게시글/댓글 좋아요 기능

**Acceptance Criteria:**
- 게시글 CRUD 정상 동작
- 카테고리별 필터링 작동
- 댓글 작성 및 표시

---

## 우선순위 요약 (Implementation Order)

```
MVP (Must Have - P0)
├── Epic 1: Story 1.1, 1.2 ─── 기반 + 인증
├── Epic 2: Story 2.1, 2.2 ─── 게임 DB
├── Epic 3: Story 3.1, 3.3 ─── 리뷰 + 라이브러리
├── Epic 4: Story 4.1, 4.3 ─── DNA 분석
└── Epic 5: Story 5.1, 5.2 ─── AI 추천

Phase 2 (Should Have - P1)
├── Epic 1: Story 1.3 ──────── 소셜 로그인
├── Epic 2: Story 2.3 ──────── 홈 API 연동
├── Epic 3: Story 3.2 ──────── 리뷰 좋아요
├── Epic 4: Story 4.2 ──────── LLM 인사이트
├── Epic 5: Story 5.3 ──────── 유사 게임
└── Epic 6: Story 6.1-6.3 ─── 커뮤니티 전체

Phase 3 (Nice to Have - P2)
├── Steam/PSN/Xbox API 연동
├── DNA 카드 이미지 생성 & SNS 공유
├── 실시간 알림 시스템
├── 관리자 대시보드
└── B2B 분석 서비스
```

## 기술적 리스크 & 완화 전략

| 리스크 | 영향 | 확률 | 완화 전략 |
|--------|------|------|----------|
| Claude API 비용 초과 | 높음 | 중간 | 결과 캐싱, 호출 횟수 제한, 규칙 기반 분석 우선 |
| 콜드스타트 (데이터 부족) | 높음 | 높음 | 온보딩에서 최소 5게임 입력 유도, 시드 데이터 |
| Supabase 무료 한도 초과 | 중간 | 낮음 | 초기 무료 tier 충분, 모니터링 설정 |
| DNA 분석 정확도 불만 | 높음 | 중간 | A/B 테스트, 피드백 수집, 알고리즘 지속 개선 |
| 이미지 로딩 성능 | 중간 | 중간 | next/image 최적화, CDN, lazy loading |

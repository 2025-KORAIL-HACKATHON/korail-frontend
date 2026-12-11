# KORAIL Travel WebApp (`korail-frontend`)

코레일톡 **여행상품·패스 탭**의 사용자 경험을 개선하기 위해 개발한 모바일 웹앱 프로토타입입니다.  
AI 기반 맞춤형 국내 여행 코스·패키지 추천 서비스(**ko-trip**)와 철도 여행 동행 매칭 서비스(**ko-mate**)를 제공합니다.

> 백엔드 서버 없이도 `localStorage` 및 내장 더미 데이터를 통해 **프로필 설정 → AI 추천/예매 → 모집글 생성/필터링 → 매칭 → 1:1 채팅**까지 모든 사용자 플로우를 체험할 수 있습니다.

---

## 주요 기능

### 1. 공통 모바일 프레임 & 탭 네비게이션
- 모바일 뷰포트(`max-w-107.5`) 기반 상단 앱바(`TopAppBar`) 및 하단 탭바(`BottomTabBar`)
- **홈 (`/home`)**, **혜택·정기권 (`/benefit`)**, **여행상품·패스 (`/travel`)**, **나의 티켓 (`/my-ticket`)** 전체 탭 이동 지원
- 상단 메뉴 드로어(전체 화면 바로가기, 언어 전환) 및 채팅 목록 바로가기

### 2. 여행 프로필 & 본인인증
- **여행 프로필 설정 (`/travel/profile`)**: 이름, 닉네임, 성별, 생년월일, 거주 지역, 소개글, MBTI, 기상 시간, 음식 취향, 기타 선호(금연/금주) 저장 및 수정
- **본인인증 (`/auth/verify`)**: 더미 본인인증 완료/초기화 상태 관리 및 프로필 화면 연동
- 프로필 미등록 상태에서 서비스 진입 시 안내 모달(`MateRequirementModal`) 노출

### 3. `ko-trip` — AI 여행 코스 & 패키지 추천
- **여행 조건 입력 (`/travel/recommend/input`)**: 여행 유형(자유여행 / 패키지여행), 출발·도착 날짜, 전국 시/도·시/군/구 출발지·도착지, 여행 목적, 일정 강도, 동행 인원 선택
- **취향 분석 로딩 (`/travel/recommend/loading`)**: 진행률 애니메이션 및 로딩 영상 재생
- **AI 추천 일정표 (`/travel/recommend/itinerary`)**: 선택한 여행 기간(`당일` ~ `4박이상`)에 맞춘 일차별 타임라인과 가는/오는 KTX 맞춤 승차권 추천, 승차권 더미 예매(`나의 티켓` 연동)
- **패키지 추천 리스트 (`/travel/recommend/packages`)**: 도착지·기간·목적 기반 추천 패키지 필터링, 가격순/관련도순 정렬, 페이지네이션, 패키지 더미 예약(`나의 티켓` 연동)

### 4. `ko-mate` — 여행 메이트 매칭 & AI 자동 모집글
- **모집글 목록 & 맞춤형 필터 (`/travel/ko-trip`, `/travel/ko-trip/filter`)**: 지역·기간·동행 인원 조건 필터링 및 필터 초기화 지원
- **3단계 AI 모집글 생성 (`/travel/ko-trip/info` → `step1` → `step2` → `loading` → `generate` → `done`)**:
  - 직접 입력 / 승차권 예약 정보 불러오기 / 이전 이용 기록 불러오기 모드 지원
  - 입력한 여행 정보와 선호 동행자 조건을 바탕으로 AI 추천 제목·소개글 자동 생성 및 편집 후 목록에 즉시 등록
- **모집글 상세 & 매칭 완료 (`/travel/ko-trip/[postId]`, `/travel/ko-trip/[postId]/matched`)**:
  - 작성자 프로필 모달, 내 프로필 기반 매칭 점수 요약, 매칭 신청 및 안전한 여행 팁 제공

### 5. 1:1 여행 메이트 채팅
- **채팅 목록 (`/travel/chat`)**: 매칭 완료 시 채팅방 자동 생성, 최근 메시지 및 시간 표시
- **채팅방 (`/travel/chat/[roomId]`)**: 상단 모집글 요약 카드(동행 신청하기 / 모집글 확인하기), 한글 IME 입력 처리, 키워드 기반 상대방 자동 응답 및 대화 내역 영속화(`localStorage`)

---

## 기술 스택

| 분류 | 기술 |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 4 |
| State Management | Zustand 5, TanStack Query 5 |
| Persistence (Dummy Mode) | Browser `localStorage` |
| Package Manager | Yarn 4 (Corepack) |

---

## 프로젝트 구조

```text
src/
├── app/
│   ├── page.tsx                              # 스플래시 화면 (/home 자동 이동)
│   ├── home/page.tsx                         # 홈 탭
│   ├── benefit/page.tsx                      # 혜택·정기권 탭
│   ├── my-ticket/page.tsx                    # 나의 티켓 (예매 내역 조회/취소)
│   ├── ticket/page.tsx                       # 승차권 구매 이력 (더미 토글)
│   ├── auth/verify/page.tsx                  # 본인인증 (더미 토글)
│   └── travel/
│       ├── page.tsx                          # 여행상품·패스 메인
│       ├── profile/page.tsx                  # 여행 프로필 설정/수정
│       ├── recommend/
│       │   ├── input/page.tsx                # ko-trip 조건 입력
│       │   ├── loading/page.tsx              # AI 분석 로딩
│       │   ├── itinerary/page.tsx            # 자유여행 AI 추천 일정표
│       │   └── packages/page.tsx             # 패키지 추천 리스트
│       ├── ko-trip/
│       │   ├── page.tsx                      # ko-mate 모집글 목록
│       │   ├── filter/page.tsx               # 맞춤형 모집글 필터
│       │   ├── [postId]/page.tsx             # 모집글 상세
│       │   ├── [postId]/matched/page.tsx     # 매칭 완료
│       │   └── info/                         # AI 모집글 생성 플로우 (step1/step2/loading/generate/done)
│       └── chat/
│           ├── page.tsx                      # 채팅 목록
│           └── [roomId]/page.tsx             # 1:1 채팅방
├── components/
│   ├── common/Modal.tsx                      # 공통 모달
│   ├── mobile/                               # MobileFrame, TopAppBar, BottomTabBar
│   └── travel/                               # RegionCarousel, MatePostCarousel, StepProgress, MateRequirementModal
├── data/
│   ├── packages.ts                           # 패키지 상품 더미 데이터
│   └── region.ts                             # 전국 시/도 및 시/군/구 코드 데이터
├── hooks/
│   ├── useInView.ts                          # IntersectionObserver 훅
│   └── useTravelProfile.ts                   # 여행 프로필 조회/저장 훅
├── lib/
│   ├── koTripMock.ts                         # ko-mate 초기 모집글·채팅방·목적 이미지 매핑
│   ├── koTripStorage.ts                      # 모집글/필터/채팅방/메시지 localStorage 관리
│   ├── ticketStorage.ts                      # 나의 티켓 및 인증/구매이력 키 관리
│   ├── travelProfileStorage.ts               # 여행 프로필 localStorage 관리
│   ├── providers.tsx                         # React Query Provider
│   └── queryClient.ts                        # QueryClient 설정
├── stores/
│   ├── appStore.ts                           # 전역 탭/언어 상태
│   └── recommendStore.ts                     # ko-trip 입력/추천 결과 상태
└── types/
    ├── profile.ts                            # TravelProfile 타입
    └── recommend.ts                          # RecommendInput, ItineraryDay, PackageItem 타입
```

---

## 시작하기

### 요구 사항
- Node.js 20 이상
- Yarn 4 (`corepack enable` 권장)

### 설치 및 실행

```bash
# 의존성 설치
yarn install

# 개발 서버 실행
yarn dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)으로 접속하면 스플래시 화면 후 앱을 확인할 수 있습니다.

### 빌드 및 린트

```bash
# 프로덕션 빌드
yarn build

# 프로덕션 서버 실행
yarn start

# ESLint 검사
yarn lint
```

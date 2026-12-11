export type TripPost = {
  id: string;
  title: string;
  desc: string;
  nickname: string;
  ageGroup: string;
  gender: string;
  start: string;
  end: string;
  daysText: string;
  region: string;
  period: string;
  people: string;
  intensity: string;
  budget: string;
  purpose: string;
  mateTypes: string[];
  companionSummary: string;
  authorTags: string[];
  purposeImages: string[];
};

export type ChatRoom = {
  id: string;
  postId?: string;
  name: string;
  lastText: string;
  lastAgo: string;
  updatedAt?: number;
};

export type KoTripFilter = {
  region: string | null;
  period: string | null;
  people: string | null;
};

export const PURPOSE_IMAGE_LIST = [
  "/images/leisure.png",
  "/images/culture.png",
  "/images/nature.png",
  "/images/cozy.png",
  "/images/meal.png",
  "/images/shopping.png",
  "/images/travel.png",
  "/images/visit.png",
  "/images/sns.png",
] as const;

export const PURPOSE_IMAGE_MAP: Record<string, string> = {
  "체험·액티비티": "/images/leisure.png",
  "문화·예술·역사": "/images/culture.png",
  "자연과 함께": "/images/nature.png",
  "여유롭게 힐링": "/images/cozy.png",
  "관광보다 먹방": "/images/meal.png",
  "쇼핑은 열정적으로": "/images/shopping.png",
  "여행지 느낌 물씬": "/images/travel.png",
  "유명 관광지 필수": "/images/visit.png",
  "SNS 핫플": "/images/sns.png",
};

export const mockPosts: TripPost[] = [
  {
    id: "1",
    title: "부산 해운대·광안리 맛집 같이 가실 분 구해요",
    desc: "혼자 가기 어려운 해산물 맛집과 광안리 오션뷰 카페 같이 가실 분 구합니다! 제가 부산 현지 맛집 정보를 많이 알고 있어요.",
    nickname: "트랙션 팀원",
    ageGroup: "20대",
    gender: "여자",
    start: "25.12.14",
    end: "25.12.15",
    daysText: "(2일)",
    region: "부산",
    period: "1박2일",
    people: "2명",
    intensity: "중간",
    budget: "20-29만원",
    purpose: "관광보다 먹방",
    mateTypes: ["식사 동행", "포토 동행"],
    companionSummary:
      "성별: 무관 / 연령대: 20대 / MBTI: ENFP / 기상: 유연함 / 음식: 한식, 해산물 / 금연",
    authorTags: ["#유연함", "#한식", "#ENFP", "#금연"],
    purposeImages: ["/images/meal.png", "/images/sns.png"],
  },
  {
    id: "2",
    title: "강릉 바다 보며 여유롭게 힐링 메이트 구합니다",
    desc: "안목해변 커피거리랑 중앙시장 들르면서 천천히 쉬다 오는 일정이에요. 사진 찍는 것도 좋아하시는 분 환영합니다.",
    nickname: "힐링매니아",
    ageGroup: "30대",
    gender: "남자",
    start: "25.12.20",
    end: "25.12.22",
    daysText: "(3일)",
    region: "강원",
    period: "2박3일",
    people: "3명",
    intensity: "여유",
    budget: "30-39만원",
    purpose: "여유롭게 힐링",
    mateTypes: ["부분 동행", "포토 동행"],
    companionSummary:
      "성별: 무관 / 연령대: 20~30대 / MBTI: INFP / 기상: 아침형 / 음식: 양식 / 금연",
    authorTags: ["#아침형", "#양식", "#INFP", "#금연"],
    purposeImages: ["/images/cozy.png", "/images/nature.png"],
  },
  {
    id: "3",
    title: "서울 성수·익선동 SNS 핫플 원데이 투어",
    desc: "주말 당일치기로 팝업스토어랑 감성 카페 위주로 돌 예정입니다! 서로 인생샷 찍어주실 분 편하게 연락 주세요.",
    nickname: "핫플수집가",
    ageGroup: "20대",
    gender: "여자",
    start: "26.01.03",
    end: "26.01.03",
    daysText: "(당일)",
    region: "서울",
    period: "당일",
    people: "2명",
    intensity: "강행군",
    budget: "10-19만원",
    purpose: "SNS 핫플",
    mateTypes: ["포토 동행", "투어 동행"],
    companionSummary:
      "성별: 여성 / 연령대: 20대 / MBTI: ESFJ / 기상: 아침형 / 음식: 일식 / 금연",
    authorTags: ["#아침형", "#일식", "#ESFJ", "#금연"],
    purposeImages: ["/images/sns.png", "/images/shopping.png"],
  },
  {
    id: "4",
    title: "전주 한옥마을 먹방 & 야경 산책 동행",
    desc: "KTX 타고 전주 가서 한옥마을 먹거리 투어하고 남부시장 야시장까지 같이 다녀요. 일정은 유동적으로 맞춰요!",
    nickname: "맛집헌터",
    ageGroup: "30대",
    gender: "남자",
    start: "26.01.10",
    end: "26.01.11",
    daysText: "(2일)",
    region: "전라도",
    period: "1박2일",
    people: "4명 이상",
    intensity: "중간",
    budget: "20-29만원",
    purpose: "문화·예술·역사",
    mateTypes: ["식사 동행", "전체 동행"],
    companionSummary:
      "성별: 무관 / 연령대: 무관 / MBTI: ENTP / 기상: 유연함 / 음식: 한식",
    authorTags: ["#유연함", "#한식", "#ENTP"],
    purposeImages: ["/images/culture.png", "/images/visit.png"],
  },
  {
    id: "5",
    title: "제주 올레길 자연 힐링 + 로컬 투어 함께해요",
    desc: "오름 트레킹이랑 해안도로 드라이브 같이 하실 분 구합니다. 3박 4일 동안 알차게 자연 풍경 즐겨요!",
    nickname: "사진장인",
    ageGroup: "20대",
    gender: "남자",
    start: "26.01.15",
    end: "26.01.18",
    daysText: "(4일)",
    region: "제주",
    period: "3박 이상",
    people: "3명",
    intensity: "중간",
    budget: "40-49만원",
    purpose: "자연과 함께",
    mateTypes: ["투어 동행", "숙박 공유"],
    companionSummary:
      "성별: 무관 / 연령대: 20~30대 / MBTI: ISFP / 기상: 아침형 / 음식: 한식 / 금주",
    authorTags: ["#아침형", "#한식", "#ISFP", "#금주"],
    purposeImages: ["/images/nature.png", "/images/leisure.png"],
  },
  {
    id: "6",
    title: "강원 속초 액티비티 + 중앙시장 투어",
    desc: "케이블카, 서핑 체험하고 저녁에 닭강정이랑 회 같이 드실 분! 밝고 에너지 넘치는 동행 환영해요.",
    nickname: "코레일덕후",
    ageGroup: "20대",
    gender: "여자",
    start: "26.02.01",
    end: "26.02.02",
    daysText: "(2일)",
    region: "강원",
    period: "1박2일",
    people: "2명",
    intensity: "강행군",
    budget: "20-29만원",
    purpose: "체험·액티비티",
    mateTypes: ["전체 동행", "식사 동행"],
    companionSummary:
      "성별: 무관 / 연령대: 20대 / MBTI: ESTP / 기상: 아침형 / 음식: 기타 / 금연",
    authorTags: ["#아침형", "#ESTP", "#금연"],
    purposeImages: ["/images/leisure.png", "/images/travel.png"],
  },
];

export const mockRooms: ChatRoom[] = [
  {
    id: "room-1",
    postId: "1",
    name: "트랙션 팀원",
    lastText: "안녕하세요! 부산 해운대 맛집 일정 같이 조율해볼까요?",
    lastAgo: "10분 전",
    updatedAt: 1734100000000,
  },
  {
    id: "room-2",
    postId: "2",
    name: "힐링매니아",
    lastText: "강릉역에서 11시쯤 만나면 딱 좋을 것 같아요!",
    lastAgo: "1시간 전",
    updatedAt: 1734096400000,
  },
  {
    id: "room-3",
    postId: "3",
    name: "핫플수집가",
    lastText: "성수 팝업 리스트 정리해봤는데 한번 봐주실래요?",
    lastAgo: "1일 전",
    updatedAt: 1734010000000,
  },
];

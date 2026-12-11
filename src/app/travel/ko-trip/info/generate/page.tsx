"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/mobile/MobileFrame";
import { PURPOSE_IMAGE_MAP, TripPost } from "@/lib/koTripMock";
import { KO_TRIP_CREATED_KEY, savePost } from "@/lib/koTripStorage";
import { loadTravelProfile } from "@/lib/travelProfileStorage";

const KO_TRIP_STEP1_KEY = "korail.koTripStep1.v1";
const KO_TRIP_STEP2_KEY = "korail.koTripStep2.v1";

type Step1 = {
  startDate: string;
  endDate: string;
  region: string;
  purpose: string;
  budget: string;
  intensity: string;
  people: string;
  mateTypes: string[];
};

type Step2 = {
  gender: string;
  age: string;
  mbti: string;
  wake: string;
  food: string;
  etc: string[];
};

function readJSON<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function IconBack() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function formatDatePretty(yyyyMMdd: string) {
  if (!yyyyMMdd) return "";
  const [y, m, d] = yyyyMMdd.split("-");
  if (!y || !m || !d) return yyyyMMdd;
  return `${y.slice(2)}.${m}.${d}`;
}

function nightsDaysMeta(start: string, end: string) {
  if (!start || !end) {
    return { periodLabel: "당일", daysText: "(당일)", filterPeriod: "당일" };
  }
  const s = new Date(start);
  const e = new Date(end);
  const diff = Math.floor((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  const nights = Math.max(0, diff);
  const days = nights + 1;

  if (nights === 0) {
    return { periodLabel: "당일", daysText: "(당일)", filterPeriod: "당일" };
  }
  const filterPeriod =
    nights === 1 ? "1박2일" : nights === 2 ? "2박3일" : "3박 이상";
  return {
    periodLabel: `${nights}박 ${days}일`,
    daysText: `(${days}일)`,
    filterPeriod,
  };
}

function mapPeopleToFilter(people: string) {
  if (people.includes("2")) return "2명";
  if (people.includes("3")) return "3명";
  return "4명 이상";
}

function calcAgeGroup(birth?: string) {
  if (!birth) return "20대";
  const year = Number(birth.split("-")[0]);
  if (!year) return "20대";
  const age = new Date().getFullYear() - year;
  if (age < 30) return "20대";
  if (age < 40) return "30대";
  if (age < 50) return "40대";
  return "50대";
}

export default function KoTripGeneratePage() {
  const router = useRouter();

  const [step1, setStep1] = useState<Step1 | null>(null);
  const [step2, setStep2] = useState<Step2 | null>(null);
  const [generatedTitle, setGeneratedTitle] = useState("");
  const [generatedDesc, setGeneratedDesc] = useState("");
  const [authorComment, setAuthorComment] = useState("");

  useEffect(() => {
    const s1 = readJSON<Step1>(KO_TRIP_STEP1_KEY);
    const s2 = readJSON<Step2>(KO_TRIP_STEP2_KEY);
    setStep1(s1);
    setStep2(s2);

    if (s1) {
      const { periodLabel } = nightsDaysMeta(s1.startDate, s1.endDate);
      const mateText = s1.mateTypes?.slice(0, 2).join("·") || "여행 동행";
      setGeneratedTitle(
        `[${s1.region}] ${s1.purpose} ${periodLabel} ${mateText} 구해요`
      );
      setGeneratedDesc(
        `${s1.region}으로 ${periodLabel} 일정(${s1.intensity} 강도, 예산 ${s1.budget})으로 떠나는 여행입니다. ` +
          `${s1.purpose} 테마를 중심으로 ${mateText} 함께 즐기실 ${s1.people} 메이트를 찾고 있어요!` +
          (s2 ? ` (${s2.wake} / ${s2.food} 선호)` : "")
      );
    } else {
      setGeneratedTitle("함께 떠날 기차 여행 메이트 구해요");
      setGeneratedDesc(
        "일정은 유동적으로 조율 가능하며, 부담 없이 즐겁게 동행하실 분을 찾습니다."
      );
    }
  }, []);

  const heroSrc = useMemo(() => {
    const key = step1?.purpose?.trim() ?? "";
    return PURPOSE_IMAGE_MAP[key] ?? "/images/travel.png";
  }, [step1?.purpose]);

  const chips = useMemo(() => {
    if (!step1) return [];
    const { periodLabel } = nightsDaysMeta(step1.startDate, step1.endDate);
    return [
      {
        emoji: "📅",
        label: `${formatDatePretty(step1.startDate)} ~ ${formatDatePretty(
          step1.endDate
        )} (${periodLabel})`,
      },
      { emoji: "👥", label: step1.people ?? "" },
      { emoji: "⚡", label: step1.intensity ?? "" },
      { emoji: "💰", label: step1.budget ?? "" },
      { emoji: "📍", label: step1.purpose ?? "" },
    ].filter((x) => x.label.trim().length > 0);
  }, [step1]);

  const onRegister = () => {
    const profile = loadTravelProfile();
    const { daysText, filterPeriod } = nightsDaysMeta(
      step1?.startDate ?? "",
      step1?.endDate ?? ""
    );

    const finalDesc = authorComment.trim()
      ? `${generatedDesc.trim()} ${authorComment.trim()}`
      : generatedDesc.trim();

    const companionSummary = step2
      ? `성별: ${step2.gender} / 연령대: ${step2.age} / MBTI: ${step2.mbti} / 기상: ${step2.wake} / 음식: ${step2.food}` +
        (step2.etc?.length ? ` / 기타: ${step2.etc.join(", ")}` : "")
      : "성별 무관 / 편하게 소통하며 함께 여행해요.";

    const authorTags: string[] = [];
    if (profile?.wakeUp === "morning") authorTags.push("#아침형");
    else if (profile?.wakeUp === "night") authorTags.push("#저녁형");
    else if (profile?.wakeUp === "flex") authorTags.push("#유연함");
    if (profile?.mbti) authorTags.push(`#${profile.mbti.toUpperCase()}`);
    if (profile?.food?.[0]) authorTags.push(`#${profile.food[0]}`);
    if (profile?.etc?.[0]) authorTags.push(`#${profile.etc[0]}`);

    const newPost: TripPost = {
      id: `post-${Date.now()}`,
      title: generatedTitle.trim() || "기차 여행 메이트 구합니다",
      desc: finalDesc,
      nickname: profile?.nickname || profile?.name || "코레일 여행자",
      ageGroup: calcAgeGroup(profile?.birth),
      gender: profile?.gender === "M" ? "남자" : profile?.gender === "F" ? "여자" : "무관",
      start: formatDatePretty(step1?.startDate || "2025-12-20"),
      end: formatDatePretty(step1?.endDate || "2025-12-21"),
      daysText,
      region: step1?.region || "서울",
      period: filterPeriod,
      people: mapPeopleToFilter(step1?.people || "2인"),
      intensity: step1?.intensity || "중간",
      budget: step1?.budget || "20-29만원",
      purpose: step1?.purpose || "여행지 느낌 물씬",
      mateTypes: step1?.mateTypes ?? ["부분 동행"],
      companionSummary,
      authorTags: authorTags.length > 0 ? authorTags : ["#코레일메이트", "#자유여행"],
      purposeImages: [heroSrc],
    };

    savePost(newPost);
    localStorage.setItem(KO_TRIP_CREATED_KEY, "true");
    router.replace("/travel/ko-trip/info/done");
  };

  return (
    <MobileFrame showTopBar={false} showBottomBar={false}>
      <div className="h-full bg-white flex flex-col">
        {/* 헤더 */}
        <header className="shrink-0 px-4 pt-3 pb-3 bg-white">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => router.back()}
              className="cursor-pointer p-2 -ml-2"
              aria-label="뒤로가기"
            >
              <IconBack />
            </button>
            <div className="font-black">AI 모집글 생성</div>
            <div className="w-10" />
          </div>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-5">
          {/* 목적 기반 상단 이미지 박스 */}
          <div className="relative h-44 w-full overflow-hidden rounded-3xl bg-neutral-200">
            <Image
              src={heroSrc}
              alt={step1?.purpose ? `${step1.purpose} 이미지` : "여행 이미지"}
              fill
              className="object-cover"
              priority
            />
          </div>

          <div className="mt-5">
            <div className="text-xs font-semibold text-sky-600 mb-1">
              AI 추천 제목 (수정 가능)
            </div>
            <input
              value={generatedTitle}
              onChange={(e) => setGeneratedTitle(e.target.value)}
              className="w-full text-xl font-black text-neutral-900 border-b border-neutral-200 pb-2 outline-none focus:border-sky-500"
            />
          </div>

          <div className="mt-3">
            <div className="text-xs font-semibold text-sky-600 mb-1">
              AI 추천 소개글 (수정 가능)
            </div>
            <textarea
              value={generatedDesc}
              onChange={(e) => setGeneratedDesc(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 p-3 text-sm text-neutral-700 min-h-24 outline-none focus:border-sky-500 resize-none"
            />
          </div>

          {/* 칩 */}
          <div className="mt-4 flex flex-wrap gap-2">
            {chips.map((c, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-1.5 rounded-lg shadow px-3 py-2 text-xs text-neutral-800 bg-white"
              >
                <span>{c.emoji}</span>
                <span>{c.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <div className="text-sm font-black">동행자 관련 정보</div>
            <div className="mt-2 rounded-2xl p-4 shadow text-sm text-neutral-600 min-h-20">
              {step2 ? (
                <>
                  성별: {step2.gender} / 연령대: {step2.age} / MBTI:{" "}
                  {step2.mbti}
                  <br />
                  기상: {step2.wake} / 음식: {step2.food}
                  {step2.etc?.length ? ` / 기타: ${step2.etc.join(", ")}` : ""}
                </>
              ) : (
                "Step2 데이터가 없습니다. (이전 페이지에서 '다음'을 눌러 저장되었는지 확인)"
              )}
            </div>
          </div>

          <div className="mt-6">
            <div className="text-sm font-black">작성자 관련 정보</div>
            <div className="mt-2 rounded-2xl p-4 text-sm shadow text-neutral-600 min-h-20">
              {step1 ? (
                <>
                  여행 지역: {step1.region}
                  <br />
                  동행 유형:{" "}
                  {step1.mateTypes?.length ? step1.mateTypes.join(", ") : "-"}
                  <br />
                  여행 목적: {step1.purpose}
                </>
              ) : (
                "Step1 데이터가 없습니다. (이전 페이지에서 '다음'을 눌러 저장되었는지 확인)"
              )}
            </div>
          </div>

          <div className="mt-6">
            <div className="text-sm font-black">작성자 코멘트</div>
            <textarea
              value={authorComment}
              onChange={(e) => setAuthorComment(e.target.value)}
              className="mt-2 w-full rounded-2xl p-4 text-sm min-h-24 shadow outline-none focus:ring-2 focus:ring-sky-400"
              placeholder="추가하고 싶은 말이 있다면 써주세요."
            />
          </div>
        </div>

        {/* 하단 버튼 */}
        <div className="shrink-0 border-t bg-white px-5 py-4 flex gap-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="w-1/2 h-12 rounded-2xl bg-neutral-200 text-neutral-700 font-bold cursor-pointer"
          >
            이전
          </button>
          <button
            type="button"
            onClick={onRegister}
            className="w-1/2 h-12 rounded-2xl bg-sky-500 text-white font-black cursor-pointer"
          >
            모집글 등록
          </button>
        </div>
      </div>
    </MobileFrame>
  );
}

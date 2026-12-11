"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/mobile/MobileFrame";

const BENEFITS = [
  {
    id: "BNF-1",
    badge: "인기",
    title: "내일로 두번째 이야기 패스",
    desc: "전 국민 누구나 KTX·일반열차를 자유롭게 이용하는 철도 자유여행 패스",
    price: "연속 7일권 110,000원",
    tag: "자유여행",
  },
  {
    id: "BNF-2",
    badge: "할인",
    title: "힘내라 청춘 할인",
    desc: "만 25세 ~ 33세 청년 대상 KTX 운임 최대 40% 할인 혜택",
    price: "최대 40% 할인",
    tag: "청년혜택",
  },
  {
    id: "BNF-3",
    badge: "제휴",
    title: "ko-trip 제휴 숙박·투어 10% 쿠폰",
    desc: "AI 추천 일정표에서 예약한 제휴 호텔 및 지역 투어 추가 할인",
    price: "최대 20,000원 할인",
    tag: "제휴쿠폰",
  },
  {
    id: "BNF-4",
    badge: "정기권",
    title: "일반·청소년 정기승차권",
    desc: "지정 구간을 10일/1개월 동안 합리적인 가격으로 무제한 이용",
    price: "45% ~ 60% 할인",
    tag: "출퇴근·통학",
  },
];

export default function BenefitPage() {
  const router = useRouter();
  const [claimed, setClaimed] = useState<string[]>([]);

  const toggleClaim = (id: string) => {
    setClaimed((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <MobileFrame>
      <div className="bg-white min-h-full px-5 py-6">
        <div className="text-xl font-black text-neutral-900">혜택·정기권</div>
        <p className="mt-1 text-xs text-neutral-500">
          코레일톡에서 제공하는 다양한 할인 패스와 제휴 쿠폰을 확인해보세요.
        </p>

        <div className="mt-5 space-y-4">
          {BENEFITS.map((b) => {
            const isClaimed = claimed.includes(b.id);
            return (
              <div
                key={b.id}
                className="rounded-2xl border border-neutral-100 p-4 shadow-[0_8px_20px_rgba(0,0,0,0.06)] bg-white"
              >
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-700 text-[11px] font-bold">
                    {b.badge}
                  </span>
                  <span className="text-xs text-neutral-400">#{b.tag}</span>
                </div>
                <div className="mt-2 font-bold text-neutral-900">{b.title}</div>
                <div className="mt-1 text-xs text-neutral-600 leading-relaxed">
                  {b.desc}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-black text-sky-600">
                    {b.price}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleClaim(b.id)}
                    className={[
                      "cursor-pointer h-9 px-4 rounded-full text-xs font-bold transition-colors",
                      isClaimed
                        ? "bg-emerald-50 text-emerald-600 border border-emerald-300"
                        : "bg-sky-500 text-white",
                    ].join(" ")}
                  >
                    {isClaimed ? "발급 완료" : "혜택 받기"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => router.push("/travel")}
          className="cursor-pointer mt-6 w-full h-12 rounded-2xl bg-[#0B3A5B] text-white font-bold text-sm"
        >
          여행상품·패스 보러가기
        </button>
      </div>
    </MobileFrame>
  );
}

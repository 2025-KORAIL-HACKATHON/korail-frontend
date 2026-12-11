"use client";

import MobileFrame from "@/components/mobile/MobileFrame";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => {
      router.replace("/home");
    }, 1200);

    return () => clearTimeout(t);
  }, [router]);

  return (
    <MobileFrame showTopBar={false} showBottomBar={false}>
      <main
        onClick={() => router.replace("/home")}
        className="cursor-pointer relative min-h-dvh flex flex-col justify-between bg-gradient-to-b from-[#F4F1F3] via-[#EEF2F8] to-[#5B75AE] overflow-hidden"
      >
        {/* 상단 로고 */}
        <header className="px-7 pt-10">
          <div className="text-xs font-medium text-neutral-600">
            코레일 승차권 예약 APP
          </div>
          <div className="mt-0.5 text-3xl font-black tracking-tight text-[#0B3A5B]">
            코레일<span className="text-sky-600">톡</span>
          </div>
        </header>

        {/* 중앙 슬로건 & 로딩 */}
        <section className="px-6 text-center -mt-10">
          <div className="inline-flex items-center gap-1.5 text-3xl font-black tracking-tight">
            <span className="text-sky-500">마</span>
            <span className="text-[#0B3A5B]">음</span>
            <span className="text-indigo-600">을</span>
            <span className="ml-1 text-amber-500">잇</span>
            <span className="text-[#0B3A5B]">다</span>
          </div>
          <div className="mt-1 text-sm font-bold text-[#0B3A5B]">
            당신의 코레일
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <div className="h-6 w-6 rounded-full border-2 border-[#0B3A5B]/20 border-t-[#0B3A5B] animate-spin" />
            <p className="text-xs text-neutral-600 leading-relaxed">
              로딩중입니다.
              <br />
              잠시만 기다려 주세요.
            </p>
          </div>
        </section>

        {/* 하단 시즌 프로모션 배너 */}
        <footer className="px-6 pb-10 pt-8 bg-gradient-to-t from-[#2C4780]/80 to-transparent text-white">
          <div className="flex items-center justify-center gap-3">
            <span className="text-4xl font-black tracking-tight">50%</span>
            <div className="text-left leading-tight">
              <div className="text-xs text-sky-200 font-semibold">
                지역사랑 철도여행
              </div>
              <div className="text-sm font-black">
                열차 할인쿠폰을 드려요~
              </div>
            </div>
          </div>
        </footer>
      </main>
    </MobileFrame>
  );
}

"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import useAppStore from "@/stores/appStore";

const TopAppBar = () => {
  const router = useRouter();
  const { lang, toggleLang } = useAppStore();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="h-14 shrink-0 bg-[#0B3A5B] text-white flex items-center px-4 justify-between">
        <button
          type="button"
          onClick={() => router.push("/home")}
          className="cursor-pointer flex items-center gap-2 -ml-1"
          aria-label="홈으로 이동"
        >
          <div className="relative h-8 w-8 rounded-lg overflow-hidden border border-white/20 shrink-0">
            <Image
              src="/images/org-logo.jpg"
              alt="KORAIL 로고"
              fill
              sizes="32px"
              className="object-cover"
              priority
            />
          </div>
          <span className="font-bold tracking-wide text-sm">KORAIL</span>
        </button>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => router.push("/travel/chat")}
            className="cursor-pointer p-2"
            aria-label="채팅 목록으로 이동"
          >
            <span className="text-xl">💬</span>
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="cursor-pointer p-2"
            aria-label="전체 메뉴 열기"
          >
            <span className="text-xl">☰</span>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="fixed inset-0 z-50 flex justify-center">
          <button
            type="button"
            aria-label="메뉴 닫기"
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-black/40"
          />
          <div className="relative w-full max-w-107.5 h-full pointer-events-none flex justify-end">
            <aside className="pointer-events-auto w-72 h-full bg-white shadow-2xl flex flex-col">
              <div className="h-14 bg-[#0B3A5B] text-white px-4 flex items-center justify-between">
                <span className="font-bold">전체 메뉴</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  className="cursor-pointer text-xl px-2"
                  aria-label="닫기"
                >
                  ×
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2 text-sm">
                {[
                  { label: "홈", href: "/home" },
                  { label: "여행상품·패스", href: "/travel" },
                  { label: "ko-trip AI 여행 추천", href: "/travel/recommend/input" },
                  { label: "ko-mate 여행 메이트", href: "/travel/ko-trip" },
                  { label: "채팅 목록", href: "/travel/chat" },
                  { label: "여행 프로필 설정", href: "/travel/profile" },
                  { label: "혜택·정기권", href: "/benefit" },
                  { label: "나의 티켓", href: "/my-ticket" },
                  { label: "본인인증 (더미)", href: "/auth/verify" },
                  { label: "승차권 구매 이력 (더미)", href: "/ticket" },
                ].map((item) => (
                  <button
                    key={item.href}
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      router.push(item.href);
                    }}
                    className="cursor-pointer w-full text-left px-4 py-3 rounded-xl hover:bg-neutral-100 font-medium text-neutral-800"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="p-4 border-t">
                <button
                  type="button"
                  onClick={toggleLang}
                  className="cursor-pointer w-full h-10 rounded-xl border border-neutral-200 text-xs font-semibold text-neutral-700"
                >
                  언어 설정: {lang === "KO" ? "한국어 (KO)" : "English (EN)"}
                </button>
              </div>
            </aside>
          </div>
        </div>
      )}
    </>
  );
};
export default TopAppBar;

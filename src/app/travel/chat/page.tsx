"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/mobile/MobileFrame";
import { ChatRoom } from "@/lib/koTripMock";
import { loadChatRooms } from "@/lib/koTripStorage";

export default function ChatListPage() {
  const router = useRouter();
  const [rooms, setRooms] = useState<ChatRoom[]>([]);

  useEffect(() => {
    setRooms(loadChatRooms());
  }, []);

  return (
    <MobileFrame showTopBar={false} showBottomBar={false}>
      <div className="h-full bg-white flex flex-col">
        {/* 고정 헤더 */}
        <header className="h-14 shrink-0 grid grid-cols-3 items-center px-4 bg-white shadow-[0_1px_0_rgba(0,0,0,0.06)]">
          <button
            type="button"
            onClick={() => router.back()}
            className="cursor-pointer justify-self-start text-xl leading-none"
            aria-label="뒤로가기"
          >
            ‹
          </button>
          <div className="justify-self-center font-bold">채팅 목록</div>
          <div className="justify-self-end w-6" />
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto px-6 pb-6">
          <div className="flex flex-col gap-6 pt-6">
            {rooms.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() =>
                  router.push(
                    `/travel/chat/${r.id}?otherUsername=${encodeURIComponent(
                      r.name
                    )}${r.postId ? `&postId=${encodeURIComponent(r.postId)}` : ""}`
                  )
                }
                className="border-gray-200 border-b cursor-pointer w-full text-left flex items-center gap-4 pb-6"
              >
                <div className="h-14 w-14 rounded-full bg-sky-100 text-sky-700 font-black flex items-center justify-center shrink-0">
                  {r.name.slice(0, 1)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="font-black text-neutral-900">{r.name}</div>
                  <div className="text-xs text-neutral-600 line-clamp-1 mt-0.5">
                    {r.lastText}
                  </div>
                  <div className="mt-1 text-xs text-neutral-400">
                    {r.lastAgo}
                  </div>
                </div>

                <div className="shrink-0">
                  <div className="h-9 px-4 rounded-lg bg-sky-500 text-white text-xs font-semibold flex items-center justify-center">
                    입장
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </MobileFrame>
  );
}

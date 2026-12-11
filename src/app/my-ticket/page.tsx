"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/mobile/MobileFrame";
import {
  loadMyTickets,
  removeMyTicket,
  TicketReservation,
} from "@/lib/ticketStorage";

export default function MyTicketPage() {
  const router = useRouter();
  const [tickets, setTickets] = useState<TicketReservation[]>([]);

  useEffect(() => {
    setTickets(loadMyTickets());
  }, []);

  const onCancel = (id: string) => {
    removeMyTicket(id);
    setTickets(loadMyTickets());
  };

  return (
    <MobileFrame>
      <div className="bg-white min-h-full px-5 py-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xl font-black text-neutral-900">나의 티켓</div>
            <p className="mt-1 text-xs text-neutral-500">
              예매한 승차권과 패키지 상품 내역을 확인할 수 있습니다.
            </p>
          </div>
          <button
            type="button"
            onClick={() => router.push("/ticket")}
            className="cursor-pointer text-xs font-semibold text-sky-600 underline"
          >
            구매이력 설정
          </button>
        </div>

        <div className="mt-5 space-y-4">
          {tickets.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-300 p-8 text-center text-sm text-neutral-500">
              예매된 티켓이 없습니다.
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => router.push("/travel/recommend/input")}
                  className="cursor-pointer h-10 px-5 rounded-full bg-sky-500 text-white text-xs font-bold"
                >
                  AI 추천 일정에서 예매하기
                </button>
              </div>
            </div>
          ) : (
            tickets.map((t) => (
              <div
                key={t.id}
                className="rounded-2xl border border-neutral-100 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)] bg-white"
              >
                <div className="flex items-center justify-between text-xs text-neutral-500">
                  <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-600 font-bold">
                    {t.kind === "PACKAGE" ? "패키지 상품" : "열차 승차권"}
                  </span>
                  <span>{t.date}</span>
                </div>

                {t.kind === "PACKAGE" ? (
                  <div className="mt-3">
                    <div className="font-black text-neutral-900">{t.title}</div>
                    <div className="mt-1 text-xs text-neutral-500">
                      {t.from} → {t.to} · {t.trainNo}
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <div className="text-xs font-semibold text-sky-700">
                        {t.trainNo}
                      </div>
                      <div className="mt-1 text-lg font-black text-neutral-900">
                        {t.from} → {t.to}
                      </div>
                    </div>
                    <div className="text-right text-xs text-neutral-600">
                      <div className="font-bold">출발 {t.departTime}</div>
                      <div>도착 {t.arriveTime}</div>
                    </div>
                  </div>
                )}

                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between">
                  <div className="font-black text-sky-600">
                    {t.price.toLocaleString("ko-KR")}원
                  </div>
                  <button
                    type="button"
                    onClick={() => onCancel(t.id)}
                    className="cursor-pointer h-8 px-3 rounded-lg bg-neutral-100 text-neutral-600 text-xs font-semibold"
                  >
                    예매 취소
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </MobileFrame>
  );
}

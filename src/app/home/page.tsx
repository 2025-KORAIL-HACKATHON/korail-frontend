"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import MobileFrame from "@/components/mobile/MobileFrame";
import Modal from "@/components/common/Modal";
import {
  getDummyTrainSchedules,
  STATIONS,
  TrainSchedule,
} from "@/data/trains";
import { addMyTicket } from "@/lib/ticketStorage";

type PickerTarget = "from" | "to" | null;
type ServiceModalKey =
  | "guide"
  | "location"
  | "parking"
  | "airport"
  | null;

function formatKoreanDate(yyyyMMdd: string, time: string) {
  if (!yyyyMMdd) return "날짜 선택";
  const [y, m, d] = yyyyMMdd.split("-").map(Number);
  if (!y || !m || !d) return yyyyMMdd;
  const dateObj = new Date(y, m - 1, d);
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  const dayName = days[dateObj.getDay()];
  return `${y}년 ${m}월 ${d}일 (${dayName}) ${time}`;
}

export default function HomePage() {
  const router = useRouter();

  const [isRoundTrip, setIsRoundTrip] = useState(false);
  const [fromStation, setFromStation] = useState("대전");
  const [toStation, setToStation] = useState("강릉");

  const [departDate, setDepartDate] = useState("2025-12-16");
  const [departTime, setDepartTime] = useState("10:33");
  const [returnDate, setReturnDate] = useState("2025-12-17");
  const [returnTime, setReturnTime] = useState("18:20");

  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [seniors, setSeniors] = useState(0);

  const [stationPicker, setStationPicker] = useState<PickerTarget>(null);
  const [dateModalOpen, setDateModalOpen] = useState(false);
  const [passengerModalOpen, setPassengerModalOpen] = useState(false);
  const [showSchedules, setShowSchedules] = useState(false);
  const [serviceModal, setServiceModal] = useState<ServiceModalKey>(null);
  const [toast, setToast] = useState("");

  const totalPassengers = adults + children + seniors;

  const passengerSummary = useMemo(() => {
    const parts: string[] = [];
    if (adults > 0) parts.push(`어른 ${adults}명`);
    if (children > 0) parts.push(`어린이 ${children}명`);
    if (seniors > 0) parts.push(`경로 ${seniors}명`);
    return parts.join(", ") || "어른 1명";
  }, [adults, children, seniors]);

  const schedules = useMemo(
    () => getDummyTrainSchedules(fromStation, toStation, totalPassengers),
    [fromStation, toStation, totalPassengers]
  );

  const swapStations = () => {
    setFromStation(toStation);
    setToStation(fromStation);
  };

  const reserveTrain = (train: TrainSchedule) => {
    addMyTicket({
      trainNo: train.trainNo,
      departTime: train.departTime,
      arriveTime: train.arriveTime,
      from: train.from,
      to: train.to,
      date: departDate,
      price: train.price,
      kind: "TRAIN",
    });

    if (isRoundTrip) {
      addMyTicket({
        trainNo: `${train.trainType} ${Number(train.trainNo.split(" ")[1] || 810) + 11}`,
        departTime: returnTime,
        arriveTime: "20:25",
        from: train.to,
        to: train.from,
        date: returnDate,
        price: train.price,
        kind: "TRAIN",
      });
    }

    setToast(
      isRoundTrip
        ? `${train.from}↔${train.to} 왕복 승차권이 예매되었습니다.`
        : `${train.trainNo} 승차권이 나의 티켓에 예매되었습니다.`
    );
    setTimeout(() => {
      setToast("");
      router.push("/my-ticket");
    }, 900);
  };

  const handleQuickBuy = () => {
    const fastest = schedules[0];
    if (!fastest) return;
    reserveTrain(fastest);
  };

  const services = [
    {
      key: "guide" as const,
      label: "길안내",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" fill="#1D6FA5" />
          <path d="M12 6.5L16.5 16.5L12 14.3L7.5 16.5L12 6.5Z" fill="white" />
        </svg>
      ),
    },
    {
      key: "location" as const,
      label: "열차위치",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"
            fill="#1D6FA5"
          />
        </svg>
      ),
    },
    {
      key: "parking" as const,
      label: "주차",
      badge: "정산",
      icon: (
        <span className="text-2xl font-black text-[#1D6FA5] leading-none">
          P
        </span>
      ),
    },
    {
      key: "airport" as const,
      label: "공항버스",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4" width="16" height="13" rx="3" fill="#1D6FA5" />
          <rect x="6.5" y="6.5" width="11" height="5" rx="1" fill="white" />
          <circle cx="8" cy="14.5" r="1.2" fill="white" />
          <circle cx="16" cy="14.5" r="1.2" fill="white" />
          <path d="M7 17v2M17 17v2" stroke="#1D6FA5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      ),
    },
  ];

  return (
    <MobileFrame>
      <main className="min-h-full bg-[#F2F5F8] px-4 py-4 pb-8">
        {/* 승차권 예매 카드 */}
        <section className="rounded-3xl bg-white shadow-[0_8px_24px_rgba(11,58,91,0.08)] overflow-hidden">
          {/* 카드 상단 */}
          <div className="px-5 pt-4 pb-3 flex items-center justify-between border-b border-neutral-100">
            <h1 className="text-base font-extrabold text-[#0B3A5B]">
              승차권 예매
            </h1>
            <label className="cursor-pointer inline-flex items-center gap-2 text-sm text-neutral-600 select-none">
              <input
                type="checkbox"
                checked={isRoundTrip}
                onChange={(e) => setIsRoundTrip(e.target.checked)}
                className="h-4 w-4 accent-[#0B3A5B] rounded"
              />
              <span>왕복</span>
            </label>
          </div>

          {/* 출발 / 도착 선택 */}
          <div className="px-5 pt-5 pb-4">
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              <button
                type="button"
                onClick={() => setStationPicker("from")}
                className="cursor-pointer flex flex-col items-center py-2 rounded-2xl hover:bg-sky-50 transition-colors"
              >
                <span className="text-xs text-neutral-500">출발</span>
                <span className="mt-1 text-2xl font-black text-[#0B3A5B]">
                  {fromStation}
                </span>
              </button>

              <div className="flex flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={swapStations}
                  aria-label="출발역과 도착역 바꾸기"
                  className="cursor-pointer h-8 px-3.5 rounded-full border border-[#1D6FA5] text-[#1D6FA5] flex items-center justify-center hover:bg-sky-50 transition-colors"
                >
                  ⇆
                </button>
                <span className="text-[#4A90C2] text-lg font-bold">→</span>
              </div>

              <button
                type="button"
                onClick={() => setStationPicker("to")}
                className="cursor-pointer flex flex-col items-center py-2 rounded-2xl hover:bg-sky-50 transition-colors"
              >
                <span className="text-xs text-neutral-500">도착</span>
                <span className="mt-1 text-2xl font-black text-[#0B3A5B]">
                  {toStation}
                </span>
              </button>
            </div>

            {/* 가는날 / 오는날 */}
            <button
              type="button"
              onClick={() => setDateModalOpen(true)}
              className="cursor-pointer mt-4 w-full text-left py-3 border-t border-neutral-100 flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-semibold text-[#3C88BD]">
                  {isRoundTrip ? "가는날 · 오는날" : "가는날"}
                </div>
                <div className="mt-1 text-sm font-bold text-neutral-900">
                  {formatKoreanDate(departDate, departTime)}
                </div>
                {isRoundTrip && (
                  <div className="mt-0.5 text-xs text-neutral-600">
                    오는날: {formatKoreanDate(returnDate, returnTime)}
                  </div>
                )}
              </div>
              <span className="text-sky-600 text-lg">›</span>
            </button>

            {/* 인원 선택 */}
            <button
              type="button"
              onClick={() => setPassengerModalOpen(true)}
              className="cursor-pointer w-full text-left py-3 border-t border-neutral-100 flex items-center justify-between"
            >
              <div>
                <div className="text-xs font-semibold text-[#3C88BD]">
                  인원선택
                </div>
                <div className="mt-1 text-sm font-bold text-neutral-900">
                  {passengerSummary}
                </div>
              </div>
              <span className="text-sky-600 text-lg">›</span>
            </button>
          </div>

          {/* 하단 간편구매 | 열차조회 */}
          <div className="grid grid-cols-2 bg-[#CFE3F2] text-[#0B3A5B] font-bold text-sm">
            <button
              type="button"
              onClick={handleQuickBuy}
              className="cursor-pointer h-13 flex items-center justify-center hover:bg-[#bdd7ec] transition-colors border-r border-[#9EC3DF]"
            >
              간편구매
            </button>
            <button
              type="button"
              onClick={() => setShowSchedules((prev) => !prev)}
              className="cursor-pointer h-13 flex items-center justify-center hover:bg-[#bdd7ec] transition-colors"
            >
              {showSchedules ? "조회 닫기" : "열차조회"}
            </button>
          </div>
        </section>

        {/* 토스트 메시지 */}
        {toast && (
          <div className="mt-3 rounded-2xl bg-emerald-600 text-white px-4 py-3 text-xs font-bold text-center shadow">
            {toast}
          </div>
        )}

        {/* 열차조회 결과 리스트 (더미 데이터 동작) */}
        {showSchedules && (
          <section className="mt-4 rounded-3xl bg-white p-4 shadow-[0_8px_24px_rgba(11,58,91,0.08)]">
            <div className="flex items-center justify-between mb-3">
              <div>
                <div className="text-sm font-black text-[#0B3A5B]">
                  {fromStation} → {toStation} 열차 조회 결과
                </div>
                <div className="text-xs text-neutral-500">
                  {departDate} · {passengerSummary}
                </div>
              </div>
              <span className="text-xs font-semibold text-sky-600">
                총 {schedules.length}편
              </span>
            </div>

            <div className="space-y-3">
              {schedules.map((tr) => (
                <div
                  key={tr.id}
                  className="rounded-2xl border border-neutral-200 p-3.5 hover:border-sky-400 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#0B3A5B] text-white text-[11px] font-bold">
                        {tr.trainNo}
                      </span>
                      {tr.badge && (
                        <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-700 border border-orange-200 text-[10px] font-bold">
                          {tr.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-neutral-500">
                      잔여 {tr.seatsLeft}석
                    </span>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm">
                      <div>
                        <div className="font-black text-neutral-900">
                          {tr.departTime}
                        </div>
                        <div className="text-xs text-neutral-500">
                          {tr.from}
                        </div>
                      </div>
                      <div className="text-xs text-neutral-400">
                        ─ {tr.durationText} →
                      </div>
                      <div>
                        <div className="font-black text-neutral-900">
                          {tr.arriveTime}
                        </div>
                        <div className="text-xs text-neutral-500">{tr.to}</div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => reserveTrain(tr)}
                      className="cursor-pointer px-3.5 py-2 rounded-xl bg-sky-500 text-white text-xs font-bold hover:bg-sky-600"
                    >
                      {tr.price.toLocaleString("ko-KR")}원 예매
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 시즌 배너 (클릭 시 나의 티켓 이동) */}
        <button
          type="button"
          onClick={() => router.push("/my-ticket")}
          className="cursor-pointer mt-4 w-full rounded-2xl bg-gradient-to-r from-[#3D495C] via-[#4D5A70] to-[#364152] px-5 py-4 text-left text-white shadow flex items-center justify-between"
        >
          <div>
            <div className="text-[11px] text-sky-200 font-semibold">
              KORAIL SEASON EVENT
            </div>
            <div className="mt-0.5 text-base font-black tracking-tight">
              연말연시 예약 승차권 조회 및 결제
            </div>
          </div>
          <span className="text-lg font-bold text-sky-200">→</span>
        </button>

        {/* 이런 서비스는 어떠세요? */}
        <section className="mt-6">
          <h2 className="text-sm font-extrabold text-[#0B3A5B] px-1">
            이런 서비스는 어떠세요?
          </h2>

          <div className="mt-3 rounded-3xl bg-white p-5 shadow-[0_8px_24px_rgba(11,58,91,0.06)]">
            <div className="grid grid-cols-4 gap-3">
              {services.map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setServiceModal(s.key)}
                  className="cursor-pointer flex flex-col items-center gap-2 py-2 rounded-2xl hover:bg-sky-50 transition-colors"
                >
                  <div className="relative h-10 w-10 flex items-center justify-center">
                    {s.icon}
                    {s.badge && (
                      <span className="absolute -top-1 -right-2 text-[9px] font-bold text-[#1D6FA5]">
                        {s.badge}
                      </span>
                    )}
                  </div>
                  <span className="text-xs font-bold text-neutral-800">
                    {s.label}
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-neutral-100 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => router.push("/travel")}
                className="cursor-pointer rounded-2xl bg-sky-50 px-3.5 py-3 text-left"
              >
                <div className="text-xs font-black text-[#0B3A5B]">
                  ko-trip AI 추천
                </div>
                <div className="mt-0.5 text-[11px] text-neutral-600">
                  맞춤형 기차 여행 코스
                </div>
              </button>
              <button
                type="button"
                onClick={() => router.push("/travel/ko-trip")}
                className="cursor-pointer rounded-2xl bg-indigo-50 px-3.5 py-3 text-left"
              >
                <div className="text-xs font-black text-indigo-900">
                  ko-mate 동행
                </div>
                <div className="mt-0.5 text-[11px] text-neutral-600">
                  취향 맞는 여행 메이트
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* 역 선택 모달 */}
        <Modal
          open={stationPicker !== null}
          onClose={() => setStationPicker(null)}
        >
          <div className="font-black text-base text-[#0B3A5B]">
            {stationPicker === "from" ? "출발역 선택" : "도착역 선택"}
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2 max-h-72 overflow-y-auto">
            {STATIONS.map((st) => {
              const isSelected =
                (stationPicker === "from" && st === fromStation) ||
                (stationPicker === "to" && st === toStation);
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    if (stationPicker === "from") {
                      if (st === toStation) setToStation(fromStation);
                      setFromStation(st);
                    } else if (stationPicker === "to") {
                      if (st === fromStation) setFromStation(toStation);
                      setToStation(st);
                    }
                    setStationPicker(null);
                  }}
                  className={[
                    "cursor-pointer h-10 rounded-xl border text-xs font-bold",
                    isSelected
                      ? "border-sky-500 bg-sky-50 text-sky-700"
                      : "border-neutral-200 text-neutral-700 hover:bg-neutral-50",
                  ].join(" ")}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </Modal>

        {/* 날짜·시간 선택 모달 */}
        <Modal open={dateModalOpen} onClose={() => setDateModalOpen(false)}>
          <div className="font-black text-base text-[#0B3A5B]">
            출발 일시 선택
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <div className="text-xs font-semibold text-neutral-500 mb-1.5">
                가는날
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="date"
                  value={departDate}
                  onChange={(e) => setDepartDate(e.target.value)}
                  className="h-11 rounded-xl border px-3 text-sm"
                />
                <input
                  type="time"
                  value={departTime}
                  onChange={(e) => setDepartTime(e.target.value)}
                  className="h-11 rounded-xl border px-3 text-sm"
                />
              </div>
            </div>

            {isRoundTrip && (
              <div>
                <div className="text-xs font-semibold text-neutral-500 mb-1.5">
                  오는날
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    value={returnDate}
                    min={departDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="h-11 rounded-xl border px-3 text-sm"
                  />
                  <input
                    type="time"
                    value={returnTime}
                    onChange={(e) => setReturnTime(e.target.value)}
                    className="h-11 rounded-xl border px-3 text-sm"
                  />
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setDateModalOpen(false)}
              className="cursor-pointer w-full h-11 rounded-xl bg-[#0B3A5B] text-white text-sm font-bold"
            >
              적용하기
            </button>
          </div>
        </Modal>

        {/* 인원 선택 모달 */}
        <Modal
          open={passengerModalOpen}
          onClose={() => setPassengerModalOpen(false)}
        >
          <div className="font-black text-base text-[#0B3A5B]">인원 선택</div>
          <div className="mt-4 space-y-3">
            {[
              {
                label: "어른 (만 13세 이상)",
                value: adults,
                set: setAdults,
                min: 1,
              },
              {
                label: "어린이 (만 6~12세)",
                value: children,
                set: setChildren,
                min: 0,
              },
              {
                label: "경로 (만 65세 이상)",
                value: seniors,
                set: setSeniors,
                min: 0,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between py-2 border-b border-neutral-100"
              >
                <span className="text-sm font-semibold text-neutral-800">
                  {row.label}
                </span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => row.set(Math.max(row.min, row.value - 1))}
                    className="cursor-pointer h-8 w-8 rounded-full border border-neutral-300 font-bold"
                  >
                    -
                  </button>
                  <span className="w-5 text-center text-sm font-black">
                    {row.value}
                  </span>
                  <button
                    type="button"
                    onClick={() => row.set(Math.min(9, row.value + 1))}
                    className="cursor-pointer h-8 w-8 rounded-full border border-neutral-300 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => setPassengerModalOpen(false)}
              className="cursor-pointer mt-2 w-full h-11 rounded-xl bg-[#0B3A5B] text-white text-sm font-bold"
            >
              선택 완료 ({totalPassengers}명)
            </button>
          </div>
        </Modal>

        {/* 부가 서비스 더미 모달 */}
        <Modal
          open={serviceModal !== null}
          onClose={() => setServiceModal(null)}
        >
          {serviceModal === "guide" && (
            <div>
              <div className="font-black text-base text-[#0B3A5B]">
                역사 길안내
              </div>
              <p className="mt-2 text-sm text-neutral-600">
                현재 선택된 <b>{fromStation}역</b>에서 승강장·환승 통로·편의시설
                위치를 안내합니다. (더미 안내)
              </p>
              <div className="mt-3 rounded-xl bg-sky-50 p-3 text-xs text-sky-900 space-y-1">
                <div>• KTX 타는 곳: 3층 맞이방 → 2번 승강장 (도보 3분)</div>
                <div>• 물품보관함: 동광장 출구 좌측 (잔여 12칸)</div>
              </div>
            </div>
          )}
          {serviceModal === "location" && (
            <div>
              <div className="font-black text-base text-[#0B3A5B]">
                실시간 열차 위치
              </div>
              <div className="mt-3 rounded-xl border p-3 text-xs space-y-2">
                <div className="flex justify-between font-bold text-[#0B3A5B]">
                  <span>KTX-이음 809 ({fromStation} → {toStation})</span>
                  <span className="text-emerald-600">정상 운행중</span>
                </div>
                <div className="text-neutral-600">
                  현재 위치: 오송역 통과 (정시 도착 예정)
                </div>
              </div>
            </div>
          )}
          {serviceModal === "parking" && (
            <div>
              <div className="font-black text-base text-[#0B3A5B]">
                역사 주차장 사전 정산
              </div>
              <p className="mt-2 text-xs text-neutral-600">
                열차 승차권 보유 고객은 주차 요금 30% 할인이 자동 적용됩니다.
              </p>
              <div className="mt-3 rounded-xl bg-neutral-50 p-3 text-xs text-neutral-700 space-y-1">
                <div>• {fromStation}역 제1주차장: 잔여 48면 (여유)</div>
                <div>• 예상 1일 요금: 15,000원 → 할인가 10,500원</div>
              </div>
            </div>
          )}
          {serviceModal === "airport" && (
            <div>
              <div className="font-black text-base text-[#0B3A5B]">
                공항버스 연계 안내
              </div>
              <div className="mt-3 rounded-xl bg-neutral-50 p-3 text-xs text-neutral-700 space-y-1">
                <div>• 광명역 ↔ 인천공항 T1/T2 (6770번, 20분 간격)</div>
                <div>• 소요 시간: 약 50분 / 요금: 16,000원</div>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => setServiceModal(null)}
            className="cursor-pointer mt-4 w-full h-10 rounded-xl bg-[#0B3A5B] text-white text-xs font-bold"
          >
            확인
          </button>
        </Modal>
      </main>
    </MobileFrame>
  );
}

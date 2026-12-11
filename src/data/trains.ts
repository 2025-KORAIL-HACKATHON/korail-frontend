export const STATIONS = [
  "서울",
  "용산",
  "광명",
  "수원",
  "천안아산",
  "오송",
  "대전",
  "김천구미",
  "동대구",
  "경주",
  "울산",
  "부산",
  "강릉",
  "평창",
  "전주",
  "익산",
  "광주송정",
  "여수EXPO",
  "목포",
] as const;

export type StationName = (typeof STATIONS)[number];

export type TrainSchedule = {
  id: string;
  trainType: "KTX" | "KTX-이음" | "ITX-새마을" | "무궁화호";
  trainNo: string;
  departTime: string;
  arriveTime: string;
  durationText: string;
  from: string;
  to: string;
  price: number;
  seatsLeft: number;
  badge?: string;
};

const BASE_SCHEDULES: Array<{
  trainType: TrainSchedule["trainType"];
  num: string;
  departHour: number;
  departMin: number;
  durationMin: number;
  priceFactor: number;
  seatsLeft: number;
  badge?: string;
}> = [
  {
    trainType: "KTX-이음",
    num: "809",
    departHour: 9,
    departMin: 55,
    durationMin: 123,
    priceFactor: 1.0,
    seatsLeft: 14,
    badge: "M 5% 적립",
  },
  {
    trainType: "KTX",
    num: "105",
    departHour: 11,
    departMin: 20,
    durationMin: 110,
    priceFactor: 1.15,
    seatsLeft: 5,
    badge: "최단시간",
  },
  {
    trainType: "ITX-새마을",
    num: "1007",
    departHour: 12,
    departMin: 40,
    durationMin: 165,
    priceFactor: 0.72,
    seatsLeft: 28,
  },
  {
    trainType: "KTX-이음",
    num: "815",
    departHour: 14,
    departMin: 15,
    durationMin: 125,
    priceFactor: 1.0,
    seatsLeft: 9,
    badge: "특가 10%",
  },
  {
    trainType: "무궁화호",
    num: "1211",
    departHour: 16,
    departMin: 5,
    durationMin: 205,
    priceFactor: 0.48,
    seatsLeft: 42,
  },
  {
    trainType: "KTX",
    num: "121",
    departHour: 18,
    departMin: 30,
    durationMin: 112,
    priceFactor: 1.15,
    seatsLeft: 3,
    badge: "매진임박",
  },
];

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function calcBaseFare(from: string, to: string) {
  const i1 = STATIONS.indexOf(from as StationName);
  const i2 = STATIONS.indexOf(to as StationName);
  const dist = Math.max(1, Math.abs((i1 === -1 ? 0 : i1) - (i2 === -1 ? 5 : i2)));
  return Math.round((15000 + dist * 2800) / 100) * 100;
}

export function getDummyTrainSchedules(
  from: string,
  to: string,
  passengerCount: number
): TrainSchedule[] {
  const baseFare = calcBaseFare(from, to);

  return BASE_SCHEDULES.map((item, idx) => {
    const totalStartMin = item.departHour * 60 + item.departMin;
    const totalEndMin = totalStartMin + item.durationMin;
    const endH = Math.floor(totalEndMin / 60) % 24;
    const endM = totalEndMin % 60;
    const durH = Math.floor(item.durationMin / 60);
    const durM = item.durationMin % 60;
    const unitPrice = Math.round((baseFare * item.priceFactor) / 100) * 100;

    return {
      id: `${from}-${to}-${item.num}-${idx}`,
      trainType: item.trainType,
      trainNo: `${item.trainType} ${item.num}`,
      departTime: `${pad2(item.departHour)}:${pad2(item.departMin)}`,
      arriveTime: `${pad2(endH)}:${pad2(endM)}`,
      durationText: `${durH}시간 ${durM}분`,
      from,
      to,
      price: unitPrice * Math.max(1, passengerCount),
      seatsLeft: item.seatsLeft,
      badge: item.badge,
    };
  });
}

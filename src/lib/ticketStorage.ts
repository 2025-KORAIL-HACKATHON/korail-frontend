export type TicketReservation = {
  id: string;
  trainNo: string;
  departTime: string;
  arriveTime: string;
  from: string;
  to: string;
  date: string;
  price: number;
  kind: "TRAIN" | "PACKAGE";
  title?: string;
  createdAt: number;
};

export const PURCHASE_HISTORY_KEY = "korail.purchaseHistory.v1";
export const CERT_KEY = "korail.certified.v1";
export const MY_TICKETS_KEY = "korail.myTickets.v1";

const DEFAULT_TICKETS: TicketReservation[] = [
  {
    id: "TKT-DEFAULT-1",
    trainNo: "KTX-이음 809",
    departTime: "09:55",
    arriveTime: "11:58",
    from: "서울",
    to: "강릉",
    date: "2025-12-14",
    price: 27600,
    kind: "TRAIN",
    createdAt: 1734000000000,
  },
];

export function loadMyTickets(): TicketReservation[] {
  if (typeof window === "undefined") return DEFAULT_TICKETS;
  const raw = localStorage.getItem(MY_TICKETS_KEY);
  if (!raw) {
    localStorage.setItem(MY_TICKETS_KEY, JSON.stringify(DEFAULT_TICKETS));
    return DEFAULT_TICKETS;
  }
  try {
    const parsed = JSON.parse(raw) as TicketReservation[];
    return Array.isArray(parsed) ? parsed : DEFAULT_TICKETS;
  } catch {
    return DEFAULT_TICKETS;
  }
}

export function addMyTicket(ticket: Omit<TicketReservation, "id" | "createdAt">) {
  if (typeof window === "undefined") return;
  const list = loadMyTickets();
  const next: TicketReservation = {
    ...ticket,
    id: `TKT-${Date.now()}`,
    createdAt: Date.now(),
  };
  localStorage.setItem(MY_TICKETS_KEY, JSON.stringify([next, ...list]));
  localStorage.setItem(PURCHASE_HISTORY_KEY, "true");
  return next;
}

export function removeMyTicket(id: string) {
  if (typeof window === "undefined") return;
  const list = loadMyTickets().filter((t) => t.id !== id);
  localStorage.setItem(MY_TICKETS_KEY, JSON.stringify(list));
}
